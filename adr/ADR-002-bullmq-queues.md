# ADR-002: BullMQ para colas de procesamiento asíncrono

**Status**: Aceptado

**Fecha**: 2024-01-15

**Contexto**:

La plataforma requiere procesamiento asíncrono para:

1. **Envío de emails**: Rate limiting, scheduling, reintentos
2. **Inbound processing**: Clasificación de intent con IA (puede tardar segundos)
3. **Booking meetings**: Sincronización con Calendar + CRM
4. **Throttle alerts**: Pausar inboxes cuando thresholds se exceden

Requisitos:

- Persistencia de jobs (no perder emails si worker falla)
- Reintentos con backoff exponencial
- DLQ (Dead Letter Queue) para jobs fallidos
- Priorización (emails urgentes primero)
- Rate limiting por inbox
- Observabilidad (logs, métricas, estado de colas)

## Decisión

**Adoptamos BullMQ con Redis como broker.**

Colas definidas:

```typescript
- send-batch       # Envío de emails con rate limiting
- inbound          # Procesamiento de respuestas + clasificación IA
- booked           # Post-booking: Calendar + CRM sync
- throttle.alert   # Alertas de throttling (no retry)
```

Stack:

- **BullMQ**: Library de colas sobre Redis
- **Redis**: Broker de mensajes + persistencia
- **Workers**: Proceso separado (`apps/workers`) que consume colas

## Razones

### Por qué BullMQ

✅ **Redis-backed**: Persistencia + performance

✅ **Reintentos nativos**: Backoff exponencial configurable

✅ **DLQ**: Jobs fallidos van a dead-letter queue automáticamente

✅ **Rate limiting**: Built-in limiter por cola

✅ **Priorización**: Jobs con priority field

✅ **Delays**: Schedule jobs para el futuro (útil para secuencias T2-T5)

✅ **Observabilidad**: Bull Board (web UI), métricas, eventos

✅ **TypeScript**: First-class support

✅ **Activamente mantenido**: Reemplazo oficial de Bull (deprecado)

### Alternativas consideradas

**SQS (AWS) / Cloud Tasks (GCP)**:

- ❌ Vendor lock-in
- ❌ Costo adicional
- ❌ Más latencia (red)
- ✅ Mejor para producción scale-out (considerarlo después)

**RabbitMQ**:

- ❌ Más complejo de operar que Redis
- ❌ Overhead de mantener otro servicio
- ❌ Overkill para MVP

**Kafka**:

- ❌ Overkill: diseñado para event streaming, no job queues
- ❌ Complejidad operacional alta
- ❌ No tiene concepto nativo de "job" con reintentos

**Redis Streams directamente**:

- ❌ Más bajo nivel (necesitaríamos implementar reintentos, DLQ, etc.)
- ✅ BullMQ ya lo hace sobre Redis Streams

**Temporal.io**:

- ❌ Mucho más complejo de aprender y operar
- ❌ Overhead de mantener servidor Temporal
- ✅ Considerarlo si necesitamos workflows complejos en el futuro

## Consecuencias

### Positivas

- **Desarrollo rápido**: BullMQ provee todo out-of-the-box
- **Confiabilidad**: Redis persistente + reintentos = no perdemos jobs
- **Rate limiting natural**: Limiter per-queue para emails/día
- **Separación de concerns**: Workers independientes de API
- **Escalabilidad horizontal**: Levantar más workers sin cambiar código

### Negativas

- **Dependencia de Redis**: Si Redis cae, no se procesan jobs (mitigado: Redis Sentinel/Cluster)
- **No es transaccional con Postgres**: Job puede encolarse pero DB commit fallar (mitigado: jobs idempotentes)
- **Límite de Redis**: No ideal para millones de jobs concurrentes (suficiente para MVP)

### Mitigaciones

- **Redis persistence**: AOF enabled para no perder jobs
- **Idempotencia**: Workers deben ser idempotentes (usar email_msg_id como dedup key)
- **Monitoreo**: Alertas si colas crecen > threshold
- **DLQ monitoring**: Dashboard para revisar jobs fallidos

## Implementación

### Estructura

```typescript
// API encola jobs
await queueService.addSendBatchJob({
  sequence_id,
  lead_id,
  template_id,
});

// Workers procesan
const worker = new Worker('send-batch', async (job) => {
  // 1. Check rate limits
  // 2. Render template
  // 3. Send via SMTP
  // 4. Update EmailOutbound status
});
```

### Rate Limiting

```typescript
// send-batch queue config
{
  limiter: {
    max: 30,           // Max 30 jobs
    duration: 86400000 // Per day (ms)
  }
}
```

### Reintentos

```typescript
// Default para todos los jobs
{
  attempts: 3,
  backoff: {
    type: 'exponential',
    delay: 2000  // Start at 2s, then 4s, 8s
  }
}
```

### Observabilidad

- Bull Board UI: http://localhost:3001/admin/queues (agregar después)
- Logs estructurados con Pino
- Métricas: jobs completed/failed/active
- Alertas: colas > 1000 jobs

## Referencias

- [BullMQ docs](https://docs.bullmq.io/)
- [BullMQ patterns](https://docs.bullmq.io/patterns/)
- [Redis persistence](https://redis.io/docs/management/persistence/)

## Actualizado

- 2024-01-15: ADR creado y aceptado
