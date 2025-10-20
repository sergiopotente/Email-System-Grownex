# 🚀 INICIO RÁPIDO - INSTRUCCIONES

## ⚠️ IMPORTANTE: Antes de empezar

### 1. Inicia Docker Desktop

**Docker Desktop NO está corriendo actualmente.**

1. Busca "Docker Desktop" en el menú de inicio de Windows
2. Inícialo y espera a que el icono de la ballena en la barra de tareas esté en verde
3. Una vez iniciado, continúa con los siguientes pasos

---

## 📝 Pasos para levantar la plataforma

### 1. Crear archivo .env (HAZLO MANUALMENTE)

Crea un archivo llamado `.env` en la raíz del proyecto con este contenido:

```env
# Database
DATABASE_URL=postgresql://platform:platform_dev@localhost:5432/cold_outreach
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10

# Redis
REDIS_URL=redis://localhost:6379

# API
API_PORT=3001
API_HOST=localhost
CORS_ORIGINS=http://localhost:3000

# Web
NEXT_PUBLIC_API_URL=http://localhost:3001

# Workers
WORKER_CONCURRENCY=5

# Email - SMTP (Mailhog)
SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_FROM_NAME=Cold Outreach Platform
SMTP_FROM_EMAIL=noreply@example.com

# Email - IMAP
IMAP_HOST=localhost
IMAP_PORT=1143
IMAP_USER=test@example.com
IMAP_PASSWORD=test

# Node environment
NODE_ENV=development
LOG_LEVEL=info
```

### 2. Levantar Docker Compose (después de iniciar Docker Desktop)

```bash
pnpm docker:up
```

Este comando levantará:

- ✅ **Postgres** (puerto 5432)
- ✅ **Redis** (puerto 6379)
- ✅ **Mailhog** (SMTP fake)
  - SMTP: puerto 1025
  - Web UI: http://localhost:8025
- ✅ **GreenMail** (IMAP mock, puerto 1143)

### 3. Verificar que los servicios están corriendo

```bash
docker ps
```

Deberías ver 4 contenedores corriendo.

### 4. Levantar las aplicaciones

#### Opción A: Todo junto (3 ventanas PowerShell/terminales)

**Terminal 1 - API:**

```bash
pnpm dev:api
```

La API estará en: http://localhost:3001
Docs: http://localhost:3001/api/docs

**Terminal 2 - Workers:**

```bash
pnpm dev:workers
```

**Terminal 3 - Web:**

```bash
pnpm dev:web
```

La web estará en: http://localhost:3000

#### Opción B: Un solo comando (no recomendado en Windows)

```bash
pnpm dev
```

---

## ✅ Verificar que todo funciona

### 1. Health Check de la API

Abre en tu navegador:

```
http://localhost:3001/health
```

Deberías ver:

```json
{
  "status": "ok",
  "timestamp": "...",
  "checks": {
    "database": "ok",
    "redis": "ok"
  }
}
```

### 2. Documentación OpenAPI

```
http://localhost:3001/api/docs
```

### 3. Mailhog UI (emails enviados)

```
http://localhost:8025
```

### 4. Web Frontend

```
http://localhost:3000
```

---

## 🧪 Probar el flujo completo

Una vez todo esté corriendo, prueba estos endpoints (usa Postman, curl o Thunder Client):

### 1. Generar SPEAR (mock IA)

```bash
POST http://localhost:3001/v1/spear
Headers:
  X-API-Key: test_key
  Content-Type: application/json

Body:
{
  "lead_id": "123e4567-e89b-12d3-a456-426614174000",
  "use_linkedin": true,
  "use_company_website": true
}
```

### 2. Validar Template (Quality Gate)

```bash
POST http://localhost:3001/v1/templates/validate
Headers:
  X-API-Key: test_key
  Content-Type: application/json

Body:
{
  "subject": "Quick question about operations",
  "body": "Hi there, I noticed your company is growing. Would you be open to a quick 15-minute call? We've helped similar companies improve their operations. Just wanted to see if this could be relevant for you. Looking forward to hearing from you. Best regards."
}
```

---

## 🐛 Troubleshooting

### Docker no está corriendo

**Error**: `unable to get image... pipe/dockerDesktopLinuxEngine`

**Solución**:

1. Inicia Docker Desktop desde el menú de Windows
2. Espera a que el icono esté en verde
3. Ejecuta de nuevo `pnpm docker:up`

### Puerto ya en uso

**Error**: `port is already allocated`

**Solución**:

```bash
# Ver qué está usando el puerto
netstat -ano | findstr :5432

# Matar el proceso (reemplaza PID con el número que viste)
taskkill /PID <número> /F

# O cambiar el puerto en docker-compose.yml
```

### API no inicia

**Error**: `Cannot connect to database`

**Solución**:

1. Verifica que Docker Compose está corriendo: `docker ps`
2. Ve los logs: `docker logs cold-outreach-postgres`
3. Reinicia: `pnpm docker:down && pnpm docker:up`

---

## 📚 Recursos

- **README principal**: `README.md`
- **OpenAPI spec**: `packages/contracts/openapi/api.yaml`
- **ERD**: `packages/contracts/erd.md`
- **ADRs**: carpeta `adr/`

---

## ✨ Estado del proyecto

✅ Dependencias instaladas
✅ Git inicializado
✅ Husky configurado
✅ Estructura completa creada
❌ Docker Desktop NO corriendo (necesitas iniciarlo)
❌ Archivo .env NO creado (créalo manualmente)

---

## 🎯 Próximos pasos después de arrancar

1. Explorar la documentación OpenAPI
2. Probar los endpoints con los ejemplos de arriba
3. Ver emails enviados en Mailhog
4. Implementar el frontend completo
5. Conectar integraciones reales (Calendar, CRM)
6. Reemplazar mocks de IA con OpenAI/Anthropic

---

**¡Listo! Una vez Docker Desktop esté corriendo y .env creado, ejecuta `pnpm docker:up` y luego `pnpm dev:api`** 🚀
