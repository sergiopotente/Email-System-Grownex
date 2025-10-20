# 🚀 Guía de Inicio Rápido para Desarrollo

## TL;DR - Comandos Rápidos (Windows/PowerShell)

```powershell
# 1. Node 20 LTS
nvm use 20

# 2. Instalar dependencias
corepack enable
pnpm install

# 3. Levantar Docker
docker compose up -d

# 4. Configurar .env
cd apps/api
cp .env.example .env
notepad .env  # Editar OPENAI_API_KEY si es necesario

# 5. Volver a raíz y arrancar API
cd ../..
pnpm dev:api
```

**Endpoints de verificación**:

- API Health: http://localhost:3001/v1/health
- Swagger Docs: http://localhost:3001/api/docs
- Mailhog UI: http://localhost:8025

---

## ⚠️ IMPORTANTE: NO necesitas correr migraciones en desarrollo

La API usa **`synchronize: true`** en modo desarrollo, lo que significa que TypeORM crea/actualiza las tablas automáticamente al arrancar basándose en tus entidades (`*.entity.ts`).

**NO ejecutes** `pnpm db:migrate` en desarrollo local. Solo arranca la API con `pnpm dev:api`.

---

## Prerequisitos

### 1. Node.js 20.x LTS

**CRÍTICO**: Algunas dependencias fallan con Node 22. Usa Node 20.

```powershell
# Instalar nvm-windows si no lo tienes:
# https://github.com/coreybutler/nvm-windows/releases

nvm install 20
nvm use 20
node -v  # Debe mostrar v20.x.x
```

### 2. pnpm 8+

```powershell
corepack enable
pnpm -v
```

### 3. Docker Desktop

- Descargar: https://www.docker.com/products/docker-desktop/
- Verificar: `docker --version` y `docker compose version`

---

## Estructura del Monorepo

```
.
├── apps/
│   ├── api/          ← NestJS API (Puerto 3001)
│   ├── web/          ← Frontend (Puerto 3000)
│   └── workers/      ← Background jobs
├── packages/
│   ├── contracts/    ← Tipos compartidos
│   └── agents/       ← Agentes de IA
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json
```

---

## Scripts Principales (desde raíz)

### Desarrollo

```powershell
pnpm dev:api       # API en modo watch (http://localhost:3001)
pnpm dev:web       # Frontend en modo dev (http://localhost:3000)
pnpm dev:workers   # Workers en modo watch
pnpm dev           # Todos en paralelo
```

### Build

```powershell
pnpm build:all     # Construir todo (packages + apps)
pnpm build:api     # Solo API
pnpm build:web     # Solo web
```

### Producción (requiere build previo)

```powershell
pnpm start:api     # node apps/api/dist/main.js
pnpm start:web
pnpm start:workers
```

### Docker

```powershell
docker compose up -d      # Levantar servicios
docker compose ps         # Ver estado
docker compose logs -f    # Ver logs
docker compose down       # Apagar todo
```

### Otros

```powershell
pnpm lint          # Linter en todos los paquetes
pnpm lint:fix      # Auto-fix
pnpm test          # Tests
pnpm typecheck     # Verificar tipos TS
pnpm clean         # Limpiar dist/ y node_modules
```

---

## Servicios de Infraestructura

Levantados por `docker compose up -d`:

| Servicio               | Puerto | Acceso                                                            | Credenciales                  |
| ---------------------- | ------ | ----------------------------------------------------------------- | ----------------------------- |
| **PostgreSQL**         | 5432   | `postgresql://platform:platform_dev@localhost:5432/cold_outreach` | `platform` / `platform_dev`   |
| **Redis**              | 6379   | `redis://localhost:6379`                                          | -                             |
| **GreenMail SMTP**     | 3025   | `smtp://localhost:3025`                                           | `test@example.com` / `test`   |
| **GreenMail IMAP**     | 1143   | `imap://localhost:1143`                                           | `test@example.com` / `test`   |
| **Mailhog SMTP**       | 1025   | `smtp://localhost:1025`                                           | -                             |
| **Mailhog Web UI**     | 8025   | http://localhost:8025                                             | -                             |
| **pgAdmin** (opcional) | 5050   | http://localhost:5050                                             | `admin@example.com` / `admin` |

**Nota**: pgAdmin y Redis Commander requieren `docker compose --profile debug up -d`.

---

## Variables de Entorno

### apps/api/.env

Copiar desde `.env.example`:

```bash
cp apps/api/.env.example apps/api/.env
```

**Variables clave** (ya configuradas con valores correctos para docker-compose):

```env
DATABASE_URL=postgresql://platform:platform_dev@localhost:5432/cold_outreach
REDIS_URL=redis://localhost:6379
SMTP_HOST=localhost
SMTP_PORT=3025
SMTP_SECURE=false
IMAP_HOST=localhost
IMAP_PORT=1143
IMAP_SECURE=false
OPENAI_API_KEY=sk-...  # ← EDITAR ESTO con tu clave real
```

**IMPORTANTE**: No usar TLS en dev (`SMTP_SECURE=false`, `IMAP_SECURE=false`).

---

## Flujo de Trabajo Típico

### Primera vez

```powershell
# 1. Clonar repo
git clone <repo-url>
cd cold-email-outreach-platform

# 2. Node 20
nvm use 20

# 3. Instalar
corepack enable
pnpm install

# 4. Docker
docker compose up -d

# 5. Configurar .env
cd apps/api
cp .env.example .env
notepad .env  # Editar OPENAI_API_KEY

# 6. Volver a raíz
cd ../..

# 7. (Opcional) Construir paquetes compartidos
pnpm build:all

# 8. Arrancar API
pnpm dev:api
```

### Día a día

```powershell
# Verificar Docker
docker compose ps

# Si no está corriendo:
docker compose up -d

# Arrancar API
pnpm dev:api
```

---

## Troubleshooting

### Error: "Cannot find module 'dist/main'"

✅ **Solución**: Usar `pnpm dev:api` (NO `pnpm start` ni `node dist/main`).

El script `dev:api` usa `nest start --watch` que compila automáticamente.

---

### Error: "ECONNREFUSED localhost:5432" (Postgres)

✅ **Solución**: Verificar que Docker está corriendo:

```powershell
docker compose ps
docker compose logs postgres
```

Si postgres no está activo:

```powershell
docker compose up -d postgres
```

---

### Error: "Cannot find module '@platform/contracts'"

✅ **Solución**: Construir los paquetes compartidos:

```powershell
pnpm build:all
```

---

### Warning: "Peer dependency X incompatible with Node 22"

✅ **Solución**: Cambiar a Node 20:

```powershell
nvm use 20
pnpm install
```

---

### Puerto 3001 ya en uso

✅ **Solución 1**: Matar el proceso:

```powershell
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

✅ **Solución 2**: Cambiar puerto en `apps/api/.env`:

```env
API_PORT=3002
```

---

### Docker Compose: "no configuration file provided"

✅ **Solución**: Asegurarte de estar en la raíz del monorepo:

```powershell
cd C:\Users\User\Downloads\Pruebas
docker compose up -d
```

---

## Testing Básico

### Health Check

```powershell
# API está corriendo?
curl http://localhost:3001/v1/health

# O en el navegador:
# http://localhost:3001/v1/health
```

### Swagger

Abre en el navegador: http://localhost:3001/api/docs

### Ver emails enviados (Mailhog)

Abre en el navegador: http://localhost:8025

---

## Próximos Pasos

1. ✅ Arrancar la API: `pnpm dev:api`
2. ✅ Verificar Swagger: http://localhost:3001/api/docs
3. ✅ Leer documentación de la API: [apps/api/README.md](apps/api/README.md)
4. ⏭️ Implementar features de negocio en `apps/api/src/modules/`
5. ⏭️ Añadir frontend en `apps/web/`
6. ⏭️ Configurar workers en `apps/workers/`

---

## Documentación Adicional

- **API Docs**: [apps/api/README.md](apps/api/README.md)
- **ADRs**: [adr/](adr/)
- **Changelog**: [CHANGELOG.md](CHANGELOG.md)
- **Contributing**: [CONTRIBUTING.md](CONTRIBUTING.md)

---

**¡Listo para desarrollar!** 🎉
