# @platform/api

API REST de NestJS para la plataforma de cold email outreach con IA.

## Stack

- **Framework**: NestJS 10.x
- **Runtime**: Node.js 20.x LTS (recomendado)
- **Database**: PostgreSQL 15 con pgvector
- **Cache/Queue**: Redis 7
- **Email Dev**: GreenMail (SMTP + IMAP) y Mailhog
- **Logging**: Pino
- **ORM**: TypeORM
- **Validation**: class-validator + class-transformer
- **API Docs**: Swagger/OpenAPI

## Prerequisitos

### 1. Node.js

**IMPORTANTE**: Usar Node.js **20.x LTS**. Algunas dependencias pueden fallar en Node 22.

```powershell
# Windows (con nvm-windows)
nvm install 20
nvm use 20
node -v  # Debe mostrar v20.x.x
```

### 2. pnpm

```powershell
corepack enable
pnpm -v  # Debe mostrar >=8.0.0
```

### 3. Docker Desktop

- **Windows**: Instalar [Docker Desktop para Windows](https://www.docker.com/products/docker-desktop/)
- Verificar que Docker está corriendo:

```powershell
docker --version
docker compose version
```

## Instalación

Desde la **raíz del monorepo**:

```powershell
# 1. Instalar dependencias
pnpm install

# 2. Levantar servicios de infraestructura (Postgres, Redis, SMTP, IMAP)
docker compose up -d

# 3. Verificar que los servicios están corriendo
docker compose ps
# Debes ver: postgres, redis, mailhog, imap-server (GreenMail)

# 4. Copiar variables de entorno
cd apps/api
cp .env.example .env
# Editar .env si es necesario (valores por defecto ya están configurados)

# 5. (Opcional) Construir paquetes compartidos si no se hizo antes
cd ../..
pnpm build:all
```

## Variables de Entorno

El archivo [.env.example](./.env.example) contiene todas las variables necesarias con valores por defecto para desarrollo local.

**Principales variables** (ya configuradas para docker-compose.yml):

| Variable         | Valor Dev                                                         | Descripción                      |
| ---------------- | ----------------------------------------------------------------- | -------------------------------- |
| `DATABASE_URL`   | `postgresql://platform:platform_dev@localhost:5432/cold_outreach` | URL completa de Postgres         |
| `REDIS_URL`      | `redis://localhost:6379`                                          | URL completa de Redis            |
| `SMTP_HOST`      | `localhost`                                                       | Host SMTP (GreenMail)            |
| `SMTP_PORT`      | `3025`                                                            | Puerto SMTP (GreenMail)          |
| `IMAP_HOST`      | `localhost`                                                       | Host IMAP (GreenMail)            |
| `IMAP_PORT`      | `1143`                                                            | Puerto IMAP sin TLS              |
| `OPENAI_API_KEY` | `sk-...`                                                          | **Reemplazar con tu clave real** |

**IMPORTANTE**: No usar TLS en desarrollo local (`SMTP_SECURE=false`, `IMAP_SECURE=false`).

## Scripts Disponibles

### Desarrollo (Hot Reload)

```powershell
# Desde la raíz del monorepo:
pnpm dev:api

# O desde apps/api:
cd apps/api
pnpm start:dev
```

Esto ejecuta `nest start --watch`, que:

- Compila TypeScript automáticamente
- Reinicia el servidor al detectar cambios
- Logs visibles en consola

### Build para Producción

```powershell
# Desde la raíz:
pnpm build:api

# O desde apps/api:
cd apps/api
pnpm build
```

Genera el código compilado en `apps/api/dist/`.

### Ejecutar Producción

```powershell
# Desde la raíz:
pnpm start:api

# O desde apps/api:
cd apps/api
pnpm start:prod
```

Ejecuta `node dist/main.js` (requiere haber corrido `build` antes).

### Otros Scripts

```powershell
# TypeScript typecheck (sin emitir archivos)
pnpm typecheck

# Linting
pnpm lint
pnpm lint:fix

# Tests
pnpm test
pnpm test:watch
pnpm test:cov

# Database
# Seed (insertar datos de prueba)
pnpm db:seed

# Migraciones (solo para producción, en dev usa synchronize:true)
pnpm db:migrate         # Requiere build previo
pnpm db:migrate:revert  # Requiere build previo
pnpm db:migrate:create src/database/migrations/MigrationName

# Generar OpenAPI spec
pnpm generate:openapi

# Limpiar dist/
pnpm clean
```

## Comandos PowerShell Completos (Inicio Rápido)

```powershell
# 1. Clonar el repositorio (si aún no lo hiciste)
git clone <repo-url>
cd cold-email-outreach-platform

# 2. Usar Node 20
nvm use 20

# 3. Habilitar corepack y instalar dependencias
corepack enable
pnpm install

# 4. Levantar infraestructura Docker
docker compose up -d

# 5. Verificar servicios
docker compose ps

# 6. Configurar .env
cd apps/api
cp .env.example .env
# Editar OPENAI_API_KEY en .env con tu clave real
notepad .env

# 7. (Opcional) Construir paquetes compartidos
cd ../..
pnpm build:all

# 8. Arrancar la API en modo desarrollo
pnpm dev:api
```

## Endpoints Principales

Una vez arrancada la API:

- **Health Check**: [http://localhost:3001/v1/health](http://localhost:3001/v1/health)
- **Swagger Docs**: [http://localhost:3001/api/docs](http://localhost:3001/api/docs)
- **API Base**: `http://localhost:3001/v1/`

## Servicios de Infraestructura

| Servicio                    | Puerto | URL / Acceso                                                                |
| --------------------------- | ------ | --------------------------------------------------------------------------- |
| **Postgres**                | 5432   | `postgresql://platform:platform_dev@localhost:5432/cold_outreach`           |
| **Redis**                   | 6379   | `redis://localhost:6379`                                                    |
| **Mailhog Web UI**          | 8025   | [http://localhost:8025](http://localhost:8025)                              |
| **Mailhog SMTP**            | 1025   | `smtp://localhost:1025`                                                     |
| **GreenMail SMTP**          | 3025   | `smtp://localhost:3025`                                                     |
| **GreenMail IMAP**          | 1143   | `imap://test@example.com:test@localhost:1143`                               |
| **pgAdmin** (debug)         | 5050   | [http://localhost:5050](http://localhost:5050) (requiere `--profile debug`) |
| **Redis Commander** (debug) | 8081   | [http://localhost:8081](http://localhost:8081) (requiere `--profile debug`) |

**Credenciales IMAP/SMTP de dev (GreenMail)**:

- Usuario: `test@example.com`
- Password: `test`

## Troubleshooting

### Error: Cannot find module 'dist/main'

**Solución**: El problema original. Asegúrate de usar `pnpm dev:api` (que ejecuta `nest start --watch`) o `pnpm start:dev` desde `apps/api`.

### Error: ECONNREFUSED al conectar a Postgres/Redis

**Solución**: Verificar que Docker esté corriendo y los servicios levantados:

```powershell
docker compose ps
docker compose logs postgres
docker compose logs redis
```

Si los contenedores no están activos:

```powershell
docker compose up -d
```

### Error: Module not found '@platform/contracts' o '@platform/agents'

**Solución**: Construir los paquetes compartidos:

```powershell
pnpm build:all
```

### Warning: Peer dependencies / librerías incompatibles con Node 22

**Solución**: Cambiar a Node 20.x LTS:

```powershell
nvm install 20
nvm use 20
pnpm install
```

### IMAP connection timeout

**Solución**: Verificar que estás usando el puerto correcto (`1143`) y `IMAP_SECURE=false`:

```powershell
# En .env
IMAP_PORT=1143
IMAP_SECURE=false
```

### Puerto 3001 ya en uso

**Solución**: Cambiar el puerto en `.env`:

```env
API_PORT=3002
```

O matar el proceso que está usando el puerto:

```powershell
# Encontrar el proceso en puerto 3001
netstat -ano | findstr :3001

# Matar el proceso (reemplazar <PID> con el ID del proceso)
taskkill /PID <PID> /F
```

## Arquitectura de Carpetas

```
apps/api/
├── src/
│   ├── main.ts                 # Bootstrap de NestJS
│   ├── app.module.ts           # Módulo raíz
│   ├── config/                 # Configuración (env, database, etc.)
│   ├── modules/                # Módulos de negocio
│   │   ├── leads/
│   │   ├── emails/
│   │   ├── spear/
│   │   ├── setter/
│   │   └── meetings/
│   ├── common/                 # Guards, interceptors, pipes, decorators
│   ├── database/               # Migrations, seeds, entities
│   └── scripts/                # Scripts utilitarios
├── test/                       # Tests E2E
├── dist/                       # Código compilado (gitignored)
├── .env                        # Variables de entorno (gitignored)
├── .env.example                # Template de variables
├── nest-cli.json               # Config de NestJS CLI
├── tsconfig.json               # Config TS para desarrollo
├── tsconfig.build.json         # Config TS para build
└── package.json
```

## Próximos Pasos

1. **Arrancar la API en modo desarrollo**:

   ```powershell
   pnpm dev:api
   ```

   **IMPORTANTE**: En desarrollo, la API usa `synchronize: true` (ver [src/database/database.module.ts](src/database/database.module.ts)), por lo que las tablas de TypeORM se crean/actualizan automáticamente al arrancar. **NO necesitas correr migraciones manualmente** para desarrollo local.

2. **(Opcional) Insertar datos de prueba**:

   ```powershell
   pnpm db:seed
   ```

   Nota: Actualiza [src/database/seeds/seed.ts](src/database/seeds/seed.ts) con los datos que necesites.

3. **Probar endpoints en Swagger**: [http://localhost:3001/api/docs](http://localhost:3001/api/docs)

4. **Ver logs de desarrollo**: Los logs se muestran en consola con `pino-pretty` en modo dev.

5. **Configurar OpenAI**: Editar `.env` con tu `OPENAI_API_KEY` real si vas a usar features de IA.

---

**Documentación Completa**: Ver [README.md de raíz](../../README.md) para guías adicionales del monorepo.
