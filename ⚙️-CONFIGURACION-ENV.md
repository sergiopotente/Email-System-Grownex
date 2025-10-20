# ⚙️ Configuración de Variables de Entorno

## ✅ Archivos .env Creados

Se han creado archivos `.env` específicos para cada aplicación del monorepo:

```
✅ apps/api/.env      - Configuración de la API NestJS
✅ apps/workers/.env  - Configuración de los Workers
✅ apps/web/.env      - Configuración del Frontend Next.js
✅ .env               - Variables globales (raíz)
```

---

## 📋 Configuración por Aplicación

### 🔧 **apps/api/.env**

```env
# --- API ---
NODE_ENV=development
PORT=3001

# --- DB & Redis ---
DATABASE_URL=postgresql://platform:platform_dev@localhost:5432/cold_outreach
REDIS_URL=redis://localhost:6379

# --- Correo: GreenMail para SMTP e IMAP ---
SMTP_HOST=localhost
SMTP_PORT=3025          # GreenMail SMTP (no Mailhog)
SMTP_SECURE=false

IMAP_HOST=localhost
IMAP_PORT=1143          # También funciona: 143
IMAP_SECURE=false

IMAP_USER=test@example.com
IMAP_PASS=test

# --- CORS ---
CORS_ORIGIN=http://localhost:3000

# --- Auth ---
JWT_SECRET=devsecret
API_KEYS=test_key,dev_key,admin_key
```

---

### ⚙️ **apps/workers/.env**

```env
# --- Workers ---
NODE_ENV=development

# --- DB & Redis ---
DATABASE_URL=postgresql://platform:platform_dev@localhost:5432/cold_outreach
REDIS_URL=redis://localhost:6379

# --- Correo: GreenMail ---
SMTP_HOST=localhost
SMTP_PORT=3025
IMAP_HOST=localhost
IMAP_PORT=1143

IMAP_USER=test@example.com
IMAP_PASS=test

# --- Workers Config ---
WORKER_CONCURRENCY=5
WORKER_ATTEMPTS=3
```

---

### 🌐 **apps/web/.env**

```env
# --- Web App (Next.js) ---
NODE_ENV=development

# --- API URL ---
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=Cold Outreach Platform

# --- Auth ---
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=devsecret
```

---

## 🔍 Servicios y Puertos

### **GreenMail (Servidor de correo todo-en-uno)**

GreenMail proporciona SMTP, IMAP e IMAPS en un solo contenedor:

```
📧 SMTP:  localhost:3025  (para enviar emails)
📬 IMAP:  localhost:143   (puerto estándar)
📬 IMAP:  localhost:1143  (puerto alternativo)
🔐 IMAPS: localhost:993   (puerto estándar seguro)
🔐 IMAPS: localhost:1993  (puerto alternativo seguro)
```

**Credenciales por defecto:**

- Usuario: `test@example.com`
- Password: `test`

---

### **Mailhog (Solo UI para ver emails)**

Mailhog se mantiene para visualizar emails en el navegador:

```
📧 SMTP UI: localhost:1025  (Mailhog SMTP - opcional)
🌐 Web UI:  localhost:8025  (Ver emails en navegador)
```

**Recomendación:** Usa **GreenMail (puerto 3025)** para SMTP en la API, y **Mailhog UI (puerto 8025)** para visualizar.

---

### **PostgreSQL**

```
🗄️  PostgreSQL: localhost:5432

Credenciales:
  Usuario:  platform
  Password: platform_dev
  Database: cold_outreach
```

**Connection String:**

```
postgresql://platform:platform_dev@localhost:5432/cold_outreach
```

---

### **Redis**

```
🔴 Redis: localhost:6379 (sin password)
```

**Connection String:**

```
redis://localhost:6379
```

---

## 🧪 Verificar Conexiones

### **1. PostgreSQL**

```powershell
docker exec cold-outreach-postgres psql -U platform -d cold_outreach -c "SELECT version();"
```

O usando `psql` localmente:

```powershell
psql postgresql://platform:platform_dev@localhost:5432/cold_outreach -c "SELECT version();"
```

---

### **2. Redis**

```powershell
docker exec cold-outreach-redis redis-cli ping
```

Debería responder: `PONG`

---

### **3. GreenMail IMAP**

```powershell
node test-imap-connection.js
```

Debería mostrar:

```
✅ Conexión IMAP exitosa!
```

---

### **4. GreenMail SMTP**

Puedes probar enviando un email desde Node.js:

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'localhost',
  port: 3025,
  secure: false,
});

await transporter.sendMail({
  from: 'test@example.com',
  to: 'recipient@example.com',
  subject: 'Test Email',
  text: 'This is a test email from GreenMail',
});

console.log('✅ Email enviado');
```

---

## 🔧 Comandos Útiles

### **Ver todas las variables de entorno de la API**

```powershell
Get-Content apps/api/.env
```

### **Editar el .env de la API**

```powershell
notepad apps/api/.env
# O con tu editor favorito
code apps/api/.env
```

### **Verificar que Docker lea las variables correctas**

```powershell
docker compose config
```

### **Ver logs de GreenMail**

```powershell
docker logs cold-outreach-imap -f
```

---

## 🔄 Cambios Respecto a Mailhog

### **Antes (Mailhog SMTP):**

```env
SMTP_HOST=localhost
SMTP_PORT=1025      # Mailhog SMTP
```

### **Ahora (GreenMail SMTP + IMAP):**

```env
SMTP_HOST=localhost
SMTP_PORT=3025      # GreenMail SMTP
SMTP_SECURE=false

IMAP_HOST=localhost
IMAP_PORT=1143      # GreenMail IMAP
IMAP_SECURE=false
```

**¿Por qué GreenMail?**

- ✅ Soporta **SMTP + IMAP + IMAPS** en un solo contenedor
- ✅ Credenciales preconfigurables
- ✅ Ideal para testing end-to-end
- ✅ Los workers pueden leer respuestas vía IMAP

**Mailhog se mantiene solo para su UI** (localhost:8025) porque es más bonita para visualizar emails.

---

## 📝 Notas Importantes

### **1. IMAP_PASS vs IMAP_PASSWORD**

La API está configurada para leer `IMAP_PASS` (nombre más corto). Si tu código usa `IMAP_PASSWORD`, ajusta en el `.env`.

### **2. Puertos IMAP: 143 vs 1143**

Ambos funcionan:

- `143` - Puerto estándar IMAP
- `1143` - Puerto alternativo (por si 143 está ocupado)

**Recomendación:** Usa `1143` en desarrollo para evitar conflictos con servicios del sistema.

### **3. DATABASE_URL**

El formato es:

```
postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

Si usas TypeORM o Prisma, ambos entienden esta variable directamente.

### **4. Seguridad en Desarrollo**

Los valores en `.env` son **SOLO para desarrollo**. En producción:

- Usa secretos reales
- Habilita SSL/TLS
- Usa variables de entorno del servidor (no archivos .env)

---

## 🚀 Próximos Pasos

### **1. Inicia la API**

```powershell
pnpm dev:api
```

La API leerá automáticamente `apps/api/.env` y se conectará a:

- PostgreSQL (puerto 5432)
- Redis (puerto 6379)
- GreenMail SMTP (puerto 3025)
- GreenMail IMAP (puerto 1143)

---

### **2. Inicia los Workers**

```powershell
pnpm dev:workers
```

Los workers leerán `apps/workers/.env` y procesarán:

- Emails salientes (vía SMTP 3025)
- Emails entrantes (vía IMAP 1143)
- Clasificación de respuestas
- Agendamiento de reuniones

---

### **3. Inicia el Frontend**

```powershell
pnpm dev:web
```

El frontend se conectará a la API en `http://localhost:3001`.

---

## 🐛 Troubleshooting

### **Error: "Connection refused" en PostgreSQL**

```powershell
# Verifica que el contenedor esté UP
docker compose ps postgres

# Reinicia si es necesario
docker compose restart postgres

# Verifica logs
docker logs cold-outreach-postgres
```

---

### **Error: "IMAP authentication failed"**

Verifica las credenciales:

```env
IMAP_USER=test@example.com
IMAP_PASS=test
```

Estas son las credenciales por defecto de GreenMail configuradas en `docker-compose.yml`:

```yaml
GREENMAIL_OPTS: '-Dgreenmail.users=test@example.com:test'
```

---

### **Error: "Port already in use"**

Si algún puerto está ocupado:

**Puerto 3001 (API):**

```powershell
Get-NetTCPConnection -LocalPort 3001 | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
```

**Puerto 5432 (PostgreSQL):**

```powershell
# Cambia el puerto en docker-compose.yml
ports:
  - '5433:5432'  # Usa 5433 externamente

# Y actualiza el .env
DATABASE_URL=postgresql://platform:platform_dev@localhost:5433/cold_outreach
```

---

## ✨ Resumen

```
✅ 3 archivos .env creados (api, workers, web)
✅ PostgreSQL: platform / platform_dev / cold_outreach
✅ Redis: localhost:6379 (sin password)
✅ GreenMail SMTP: localhost:3025
✅ GreenMail IMAP: localhost:1143 (o 143)
✅ Credenciales IMAP: test@example.com / test
✅ Todo listo para iniciar la API
```

---

**¡La configuración está completa!** 🎉

Ahora ejecuta:

```powershell
pnpm dev:api
```
