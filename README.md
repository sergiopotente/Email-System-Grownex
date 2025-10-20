# Cold Email Outreach Platform - MVP

Plataforma de cold email outreach con IA que convierte respuestas en reuniones, con trazabilidad completa de € y sincronización con CRM/Calendario.

## 🏗️ Arquitectura

### Monorepo Structure

```
cold-email-outreach-platform/
├── apps/
│   ├── api/              # NestJS REST API (OpenAPI)
│   ├── web/              # Next.js frontend (shadcn/ui)
│   └── workers/          # BullMQ workers (send, inbound, booked)
├── packages/
│   ├── contracts/        # OpenAPI specs + ERD + tipos compartidos
│   └── agents/           # SDK para LLMs (interfaces + mocks)
├── infra/
│   └── docker/          # Docker Compose + scripts
├── tests/
│   └── e2e/             # Tests Playwright
└── adr/                 # Architecture Decision Records
```

### Stack Tecnológico

- **Frontend**: Next.js 14 + TypeScript + shadcn/ui + Tailwind CSS
- **API**: NestJS + OpenAPI (Swagger) + Zod validation
- **Workers**: BullMQ (Redis Streams) + TypeScript
- **Database**: PostgreSQL 15 + pgvector
- **Cache/Queues**: Redis 7
- **Email**: SMTP abstraction (SES/Mailgun/Mailhog) + IMAP ingest
- **Observability**: OpenTelemetry + Pino logs + Prometheus metrics
- **Testing**: Jest + Playwright + Contract tests

## 🚀 Quick Start

### Prerequisitos

- Node.js >= 20
- pnpm >= 8
- Docker + Docker Compose

### Instalación

```bash
# Instalar dependencias
pnpm install

# Copiar variables de entorno
cp .env.example .env

# Levantar infraestructura (Postgres, Redis, Mailhog)
pnpm docker:up

# Ejecutar migraciones
pnpm db:migrate

# Seed de datos de prueba (opcional)
pnpm db:seed
```

### Desarrollo

```bash
# Levantar todos los servicios en modo desarrollo
pnpm dev

# O levantar servicios individuales
pnpm dev:api      # API en http://localhost:3001
pnpm dev:web      # Web en http://localhost:3000
pnpm dev:workers  # Workers en background
```

### Testing

```bash
# Tests unitarios
pnpm test:unit

# Tests de contrato
pnpm test:contracts

# Tests e2e (requiere docker:up)
pnpm test:e2e

# Linting
pnpm lint

# Type checking
pnpm typecheck
```

## 📋 Contratos

### Principio "Contracts First"

Todos los cambios comienzan definiendo contratos:

1. **OpenAPI**: `packages/contracts/openapi/`
2. **ERD**: `packages/contracts/erd.md`
3. **Tipos TypeScript**: `packages/contracts/src/`

### Entidades Principales

- **Lead**: Prospecto con datos de enriquecimiento
- **Spear**: Research específico con evidence + pain + hypothesis
- **Sequence**: Campaña de emails (T1-T5)
- **EmailOutbound**: Email enviado con tracking
- **EmailInbound**: Respuesta recibida con intent clasificado
- **Meeting**: Reunión agendada con trazabilidad
- **Deal**: Oportunidad en CRM con revenue tracking
- **TrackingSpine**: Columnas de trazabilidad presentes en todos los eventos

### Endpoints API Principales

```
POST /v1/spear                     # Generar SPEAR para lead
POST /v1/templates/validate        # Quality Gate para templates
POST /v1/send                      # Encolar secuencia de emails
POST /v1/inbound                   # Ingestar email inbound
POST /v1/setter/reply              # Draft respuesta con slots
POST /v1/meetings                  # Crear meeting (12-15 min)
POST /v1/crm/hubspot/sync-meeting  # Sync a HubSpot
POST /v1/crm/ghl/sync-opportunity  # Sync a GoHighLevel
```

Ver documentación completa en: http://localhost:3001/api/docs

## 🔄 Flujo de Trabajo

### 1. Onboarding (Web)

- Conectar Google Calendar (OAuth stub)
- Conectar CRM (HubSpot/GoHighLevel stub)
- Verificar DNS (SPF/DKIM/DMARC simulado)
- Configurar límites de envío

### 2. Campaña Cold Email

1. **Import Leads** → `Lead` en DB
2. **Generate SPEAR** → `POST /v1/spear` (mock IA)
3. **Quality Gate** → `POST /v1/templates/validate`
4. **Send Sequence** → Cola `send-batch`
   - Worker respeta rate limits (30/día, 1/72h por lead)
   - Adaptive throttling (pausa si bounce>1% o complaints>0.08%)
5. **Inbound Email** → Cola `inbound`
   - Parser IMAP/webhook
   - Clasificación de intent (mock IA)
6. **Setter Response** → `POST /v1/setter/reply`
   - Draft con slots (fecha/hora/enlace)
7. **Meeting Booked** → Cola `booked`
   - Crear evento Calendar (12-15 min)
   - Tracking spine heredado
   - Webhook a CRM

### 3. Panel de Operación

- **Enviados** → EmailOutbound (status, opens, clicks)
- **Respuestas** → EmailInbound (intent, classification)
- **Meetings** → Meeting (booked, completed, no-show)
- **Filtros**: campaign_id, date range, inbox, lead_status

## 🔐 Seguridad

- **Auth**: API Key por organización + RBAC (Owner/Ops/Viewer)
- **Secrets**: Variables de entorno (nunca hardcoded)
- **Rate Limiting**: Por IP y por organización
- **Headers**: Helmet + CORS configurado
- **Supresión**: Lista de unsubscribe + List-Unsubscribe header
- **PII**: Scan en Quality Gate (placeholder)

## 📊 Observabilidad

- **Logs**: Pino (structured JSON) con correlation-id
- **Métricas**: Prometheus endpoint `/metrics`
- **Trazas**: OpenTelemetry (opcional, via OTEL_ENABLED)
- **Health**: `/health` con checks de DB/Redis

## 🐳 Docker Compose

Services incluidos:

- **postgres**: PostgreSQL 15 (puerto 5432)
- **redis**: Redis 7 (puerto 6379)
- **mailhog**: SMTP fake + UI (puerto 1025/8025)
- **imap-server**: IMAP mock (puerto 1143)

```bash
# Ver logs
pnpm docker:logs

# Bajar servicios
pnpm docker:down
```

## 🧪 Testing Strategy

### Unit Tests (Jest)

- Validadores Quality Gate
- Rate limiting logic
- Tracking spine inheritance
- Template rendering

### Contract Tests

- OpenAPI schema validation
- Request/response conformance
- Type safety entre packages

### E2E Tests (Playwright)

Flujo happy path completo:

1. Import leads
2. T1 enviado
3. Reply inbound
4. Intent clasificado (mock)
5. Setter responde
6. Meeting creado
7. Webhook HubSpot OK

## 🚢 CI/CD

GitHub Actions workflows:

- **lint**: ESLint + Prettier
- **test**: Unit + Contract tests
- **build**: Apps + Packages
- **e2e**: Playwright contra Docker Compose
- **security**: npm audit + Snyk (opcional)
- **deploy**: Preview en Vercel (web) + Fly.io (api/workers)

## 📚 ADRs

Decisiones arquitectónicas documentadas en `/adr/`:

- ADR-001: Monorepo con pnpm
- ADR-002: BullMQ vs Redis Streams
- ADR-003: Zod validation + OpenAPI generation
- ADR-004: Tracking spine pattern

## 🔧 Scripts Útiles

```bash
# Generar OpenAPI desde decoradores NestJS
pnpm generate:openapi

# Limpiar todo (node_modules + builds)
pnpm clean

# Format code
pnpm format

# Logs de Docker
pnpm docker:logs
```

## 📝 Convenciones

### Git Commits (Conventional Commits)

```
feat: agregar endpoint de meetings
fix: corregir rate limiting en send-batch
docs: actualizar README con ejemplos
test: agregar e2e para flujo booking
chore: actualizar dependencias
```

### Branches

- `main`: producción
- `develop`: desarrollo
- `feature/*`: nuevas features
- `fix/*`: bug fixes
- `hotfix/*`: fixes urgentes en prod

## 🤝 Contribuir

1. Fork el repo
2. Crear branch: `git checkout -b feature/nueva-feature`
3. Commit: `git commit -m 'feat: agregar nueva feature'`
4. Push: `git push origin feature/nueva-feature`
5. Abrir Pull Request

## 📄 Licencia

MIT License - ver LICENSE file para detalles

## 🆘 Troubleshooting

### Error: Cannot connect to database

```bash
# Verificar que Postgres esté corriendo
pnpm docker:logs postgres

# Recrear contenedor
pnpm docker:down && pnpm docker:up
```

### Error: Redis connection refused

```bash
# Verificar que Redis esté corriendo
pnpm docker:logs redis

# Check puerto
netstat -an | grep 6379
```

### Tests e2e fallan

```bash
# Asegurar que Docker Compose está up
pnpm docker:up

# Ejecutar migraciones
pnpm db:migrate

# Re-ejecutar tests
pnpm test:e2e
```

## 📞 Soporte

Para issues y preguntas: [GitHub Issues](https://github.com/tu-org/cold-email-platform/issues)
