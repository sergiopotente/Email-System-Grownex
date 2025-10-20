# ADR-004: Tracking Spine Pattern para trazabilidad end-to-end

**Status**: Aceptado

**Fecha**: 2024-01-15

**Contexto**:

Para convertir respuestas en meetings y trackear revenue, necesitamos:

1. **Atribuir cada meeting/deal a la campaña original** que lo generó
2. **Trazabilidad completa**: Campaign → Sequence → Email → Reply → Meeting → Deal
3. **Analytics**: "¿Cuántos meetings generó la campaña X?", "¿Qué template tiene mejor conversion?"
4. **Debugging**: "¿Por qué este lead recibió este email?"

Problema tradicional:

- Relaciones FK simples (email → lead) no capturan contexto completo
- Joins complejos para queries de analytics
- Difícil rastrear origen cuando datos se borran

## Decisión

**Adoptamos el patrón "Tracking Spine": cada evento hereda metadata de rastreo completa del evento anterior.**

Tracking Spine schema:

```typescript
interface TrackingSpine {
  campaign_id: string; // ID de la campaña
  domain_id: string; // Dominio de envío
  inbox_id: string; // Inbox de envío
  sequence_id?: string; // Secuencia (si aplica)
  template_id?: string; // Template usado
  email_msg_id?: string; // Message-ID del email original
  lead_id: string; // Lead asociado
  spear_id?: string; // SPEAR usado
  setter_mode?: string; // human | ai_assisted | full_ai
}
```

## Flujo de herencia

```
1. Sequence crea tracking spine base:
   { campaign_id, domain_id, inbox_id }

2. EmailOutbound hereda + añade:
   { ...sequence.tracking, template_id, spear_id, lead_id, email_msg_id }

3. EmailInbound hereda todo de EmailOutbound:
   { ...emailOutbound.tracking }

4. Meeting hereda todo en campo JSONB:
   { tracking: { ...emailInbound.tracking, setter_mode } }

5. Deal hereda tracking de Meeting:
   { tracking: { ...meeting.tracking } }
```

## Razones

### Por qué este pattern

✅ **Inmutable**: Tracking nunca se pierde, incluso si email se borra

✅ **Queries simples**: `WHERE tracking->>'campaign_id' = 'xxx'` (sin joins complejos)

✅ **Analytics rápido**: Index en `(tracking->>'campaign_id')` + Postgres JSONB

✅ **Debugging fácil**: Ver tracking en cualquier evento muestra todo el contexto

✅ **Extensible**: Agregar campos al tracking sin cambiar schema

✅ **Cross-system**: Tracking se propaga a CRM (HubSpot/GHL) en .ics metadata

### Alternativas consideradas

**FK cascade con múltiples joins**:

```sql
SELECT * FROM deals d
JOIN meetings m ON m.id = d.meeting_id
JOIN email_inbound ei ON ei.id = m.inbound_email_id
JOIN email_outbound eo ON eo.id = ei.outbound_email_id
JOIN sequences s ON s.id = eo.sequence_id
WHERE s.campaign_id = 'xxx'
```

- ❌ Queries complejos y lentos
- ❌ Si email se borra, perdemos tracking
- ❌ Dificulta analytics

**Tabla separada tracking_events**:

```sql
CREATE TABLE tracking_events (
  id UUID PRIMARY KEY,
  entity_type VARCHAR(50),  -- 'email', 'meeting', 'deal'
  entity_id UUID,
  tracking JSONB
);
```

- ❌ Overhead de mantener tabla separada
- ❌ Sincronización manual entre tablas
- ✅ Útil si necesitamos auditoria completa (considerarlo después)

**Google Analytics style (utm\_\* params)**:

- ❌ Solo funciona para web, no para emails
- ❌ Fácil de perder si user no hace click

## Implementación

### Database schema

```sql
-- Sequence define tracking base
CREATE TABLE sequences (
  campaign_id UUID NOT NULL,
  domain_id UUID NOT NULL,
  inbox_id UUID NOT NULL,
  -- ...
);

-- EmailOutbound hereda columnas planas
CREATE TABLE email_outbound (
  campaign_id UUID NOT NULL,
  domain_id UUID NOT NULL,
  inbox_id UUID NOT NULL,
  sequence_id UUID,
  template_id UUID,
  spear_id UUID,
  lead_id UUID NOT NULL,
  -- ...
);

-- Meeting/Deal usan JSONB
CREATE TABLE meetings (
  tracking JSONB NOT NULL,
  -- ...
);

CREATE INDEX idx_meetings_tracking_campaign_id
  ON meetings((tracking->>'campaign_id'));
```

### Propagación en código

```typescript
// 1. Al enviar email
const emailOutbound = {
  ...sequence.tracking,
  template_id,
  spear_id,
  lead_id,
  email_msg_id: generateMessageId(),
};

// 2. Al recibir reply
const emailInbound = {
  ...emailOutbound.tracking,
  // hereda todo
};

// 3. Al crear meeting
const meeting = {
  tracking: {
    ...emailInbound.tracking,
    setter_mode: 'full_ai',
  },
};

// 4. Al sync a CRM
const hubspotMeeting = {
  subject: meeting.title,
  body: `Campaign: ${meeting.tracking.campaign_id}
         Template: ${meeting.tracking.template_id}`,
};
```

### Analytics queries

```sql
-- Meetings por campaña
SELECT
  tracking->>'campaign_id' as campaign_id,
  COUNT(*) as total_meetings
FROM meetings
GROUP BY campaign_id;

-- Conversion rate por template
SELECT
  eo.template_id,
  COUNT(DISTINCT eo.id) as emails_sent,
  COUNT(DISTINCT m.id) as meetings_booked,
  (COUNT(DISTINCT m.id)::FLOAT / COUNT(DISTINCT eo.id) * 100) as conversion_rate
FROM email_outbound eo
LEFT JOIN meetings m ON m.tracking->>'email_msg_id' = eo.email_msg_id
GROUP BY eo.template_id;
```

## Consecuencias

### Positivas

- **Analytics rápido**: Queries simples, sin joins complejos
- **Inmutabilidad**: Tracking preservado incluso si emails se borran
- **Debugging trivial**: Ver tracking en meeting muestra todo el contexto
- **Extensibilidad**: Agregar campos a tracking sin migrations
- **Cross-system**: Tracking va a CRM, Calendar, webhooks

### Negativas

- **Redundancia**: Tracking duplicado en múltiples tablas (trade-off aceptado)
- **JSONB en Postgres**: Queries pueden ser lentos sin índices correctos (mitigado con GIN indexes)
- **No hay constraint FK en JSONB**: Tracking puede tener IDs inválidos (mitigado con validación en app layer)

### Mitigaciones

- Indices GIN en JSONB: `CREATE INDEX ... USING gin(tracking)`
- Validación Zod al heredar tracking
- Queries test para verificar integridad

## Referencias

- [Postgres JSONB performance](https://www.postgresql.org/docs/current/datatype-json.html)
- [Event Sourcing patterns](https://martinfowler.com/eaaDev/EventSourcing.html)
- [Stripe's idempotency keys](https://stripe.com/docs/api/idempotent_requests)

## Actualizado

- 2024-01-15: ADR creado y aceptado
