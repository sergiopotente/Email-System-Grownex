# Architecture Decision Records (ADR)

Este directorio contiene los registros de decisiones arquitectónicas tomadas durante el desarrollo del proyecto.

## Formato

Cada ADR sigue el siguiente formato:

- **Título**: ADR-XXX: Título descriptivo
- **Status**: Propuesto | Aceptado | Rechazado | Deprecado | Supersedido
- **Contexto**: ¿Qué situación nos llevó a esta decisión?
- **Decisión**: ¿Qué decidimos hacer?
- **Consecuencias**: ¿Qué implicaciones tiene esta decisión?
- **Alternativas consideradas**: ¿Qué otras opciones evaluamos?

## Índice

- [ADR-001: Monorepo con pnpm](./ADR-001-monorepo-pnpm.md)
- [ADR-002: BullMQ para colas](./ADR-002-bullmq-queues.md)
- [ADR-003: Zod para validación + OpenAPI](./ADR-003-zod-validation-openapi.md)
- [ADR-004: Tracking Spine pattern](./ADR-004-tracking-spine-pattern.md)

## ¿Cuándo crear un ADR?

Crea un ADR cuando tomes una decisión que:

- Tenga impacto significativo en la arquitectura
- Sea difícil de revertir
- Requiera consenso del equipo
- Afecte a múltiples componentes
- Establezca un patrón a seguir

## Proceso

1. Crea un nuevo archivo `ADR-XXX-titulo-descriptivo.md`
2. Usa la plantilla de arriba
3. Abre PR para discusión
4. Una vez aceptado, actualiza status a "Aceptado"
