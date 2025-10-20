# 🚀 Quick Start Guide

Guía rápida para levantar el MVP de la plataforma en **menos de 5 minutos**.

## ⚡ TL;DR

```bash
# 1. Instalar
pnpm install

# 2. Levantar infra
pnpm docker:up

# 3. Configurar env
cp .env.example .env

# 4. Desarrollar
pnpm dev
```

Listo!

- **API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api/docs
- **Web**: http://localhost:3000 _(stub)_
- **Mailhog**: http://localhost:8025

---

## 📋 Requisitos

- **Node.js** >= 20
- **pnpm** >= 8
- **Docker** + Docker Compose

### Instalar pnpm

```bash
npm install -g pnpm@8.15.0
```

---

## 🏁 Setup Completo

### 1. Clonar e instalar

```bash
git clone <repo-url>
cd cold-email-outreach-platform
pnpm install
```

### 2. Levantar servicios Docker

```bash
# Postgres, Redis, Mailhog, IMAP
pnpm docker:up

# Verificar que están corriendo
pnpm docker:logs
```

Servicios disponibles:

- **Postgres**: `localhost:5432`
- **Redis**: `localhost:6379`
- **Mailhog SMTP**: `localhost:1025`
- **Mailhog UI**: http://localhost:8025
- **IMAP (GreenMail)**: `localhost:1143`

### 3. Configurar environment

```bash
cp .env.example .env
```

Valores por defecto funcionan out-of-the-box para desarrollo local.

### 4. Ejecutar migraciones

⚠️ **Nota**: Migraciones no implementadas en este stub. Por ahora TypeORM usa `synchronize: true` en desarrollo (crea tablas automáticamente).

Para producción, ejecutar:

```bash
pnpm db:migrate
```

### 5. Levantar apps

Opción A: **Todo junto** (recomendado)

```bash
pnpm dev
```

Opción B: **Servicios individuales** (en terminales separadas)

```bash
# Terminal 1: API
pnpm dev:api

# Terminal 2: Workers
pnpm dev:workers

# Terminal 3: Web (stub)
pnpm dev:web
```

---

## ✅ Verificar que funciona

### 1. Health Check

```bash
curl http://localhost:3001/health
```

Debería retornar:

```json
{
  "status": "ok",
  "timestamp": "2024-01-15T...",
  "checks": {
    "database": "ok",
    "redis": "ok"
  }
}
```

### 2. OpenAPI Docs

Abre: http://localhost:3001/api/docs

Verifica que ves todos los endpoints documentados.

### 3. Prueba flujo básico

```bash
# Generar SPEAR (mock)
curl -X POST http://localhost:3001/v1/spear \
  -H "X-API-Key: test_key" \
  -H "Content-Type: application/json" \
  -d '{
    "lead_id": "00000000-0000-0000-0000-000000000001",
    "use_linkedin": true
  }'

# Validar template
curl -X POST http://localhost:3001/v1/templates/validate \
  -H "X-API-Key: test_key" \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Quick question",
    "body": "Hi {{first_name}}, would you be open to a quick call? Repeat this text multiple times to reach 60 words minimum for validation to pass with quality gate checks enabled."
  }'
```

---

## 🧪 Testing

```bash
# Linting
pnpm lint

# Type checking
pnpm typecheck

# Unit tests
pnpm test:unit

# E2E tests (requiere docker:up)
pnpm test:e2e
```

---

## 📚 Próximos pasos

1. **Explorar API Docs**: http://localhost:3001/api/docs
2. **Revisar contratos**: `packages/contracts/openapi/api.yaml`
3. **Leer ADRs**: `adr/` para decisiones arquitectónicas
4. **Implementar features**:
   - Completar integraciones (Calendar, CRM)
   - Implementar frontend Next.js
   - Agregar tests adicionales
   - Implementar migraciones de DB

---

## 🐛 Troubleshooting

### Puerto 5432 ya en uso

```bash
# Cambiar puerto en docker-compose.yml
ports:
  - '5433:5432'  # Usar 5433 en host

# Actualizar .env
DATABASE_URL=postgresql://platform:platform_dev@localhost:5433/cold_outreach
```

### API no inicia

```bash
# Ver logs completos
pnpm dev:api

# Verificar que Docker está corriendo
docker ps

# Reiniciar servicios
pnpm docker:down && pnpm docker:up
```

### Tests fallan

```bash
# Asegurar que Docker está up
pnpm docker:up

# Reinstalar dependencias
pnpm clean
pnpm install
```

---

## 📖 Recursos

- [README principal](./README.md)
- [Guía de contribución](./CONTRIBUTING.md)
- [ADRs](./adr/)
- [OpenAPI Spec](./packages/contracts/openapi/api.yaml)
- [ERD](./packages/contracts/erd.md)

---

## 💬 Soporte

- Issues: GitHub Issues
- Docs: `/docs` (cuando estén)
- Team: Discord/Slack

---

¡Listo para desarrollar! 🎉
