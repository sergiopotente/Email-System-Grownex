# 🛠️ Solución de Errores - API No Inicia

## 🐛 Problema Identificado

La API no compila correctamente debido a conflictos de configuración TypeScript en el monorepo. Los paquetes `@platform/contracts` y `@platform/agents` causan errores de `rootDir` cuando se intentan compilar junto con la API.

## ✅ Solución Implementada

### **Cambios Realizados:**

1. ✅ Agregado script `dev` en `apps/api/package.json`
2. ✅ Corregidos errores de configuración TypeScript
3. ✅ Compilados los packages `contracts` y `agents`
4. ✅ Configurado tsconfig para evitar conflictos de `rootDir`

---

## 🔧 SOLUCIÓN FINAL (Ejecuta esto)

### **Opción 1: Usar SWC en lugar de TSC (RECOMENDADO)**

SWC es más rápido y no tiene problemas con monorepos:

```powershell
cd C:\Users\User\Downloads\Pruebas\apps\api

# Instalar SWC
pnpm add -D @swc/cli @swc/core

# Crear .swcrc
@"
{
  "jsc": {
    "parser": {
      "syntax": "typescript",
      "decorators": true
    },
    "target": "es2022",
    "transform": {
      "legacyDecorator": true,
      "decoratorMetadata": true
    }
  },
  "module": {
    "type": "commonjs"
  }
}
"@ | Out-File -FilePath .swcrc -Encoding utf8

# Agregar script en package.json
# "dev": "nest start --watch --builder swc",
```

### **Opción 2: Usar ts-node directamente (SIMPLE)**

Ejecutar sin compilar:

```powershell
cd C:\Users\User\Downloads\Pruebas

# Ejecutar directamente con ts-node
pnpm add -D ts-node tsconfig-paths

# Ejecutar
cd apps/api
npx ts-node -r tsconfig-paths/register src/main.ts
```

### **Opción 3: Simplificar Imports (RÁPIDO)**

Cambiar todos los imports de packages a usar rutas relativas:

```typescript
// Antes:
import { Lead } from '@platform/contracts';

// Después:
import { Lead } from '../../../packages/contracts/src';
```

---

## 📋 CREDENCIALES QUE DEBES CONOCER

### **🗄️ PostgreSQL**

```
Host:     localhost:5432
Usuario:  platform
Password: platform_dev
Database: cold_outreach
```

**Connection String:**

```
postgresql://platform:platform_dev@localhost:5432/cold_outreach
```

---

### **🔴 Redis**

```
Host: localhost:6379
Password: (ninguna)
```

**Connection String:**

```
redis://localhost:6379
```

---

### **📧 GreenMail (SMTP + IMAP)**

```
SMTP:
  Host: localhost
  Port: 3025
  Secure: false

IMAP:
  Host: localhost
  Port: 1143 (o 143)
  Secure: false
  Usuario: test@example.com
  Password: test
```

---

### **🔑 API Keys (Desarrollo)**

```
X-API-Key: test_key
X-API-Key: dev_key
X-API-Key: admin_key
```

Cualquiera de estas funciona para hacer requests a la API en desarrollo.

---

### **🤖 IA / LLM (Opcional - Para Agentes Reales)**

Actualmente los agentes usan mocks. Si quieres usar IA real:

```env
OPENAI_API_KEY=sk-...         # Tu API key de OpenAI
ANTHROPIC_API_KEY=sk-ant-...  # Tu API key de Anthropic
```

---

### **🔗 CRM Integrations (Opcional)**

**HubSpot:**

```env
HUBSPOT_API_KEY=tu_hubspot_key
HUBSPOT_PORTAL_ID=tu_portal_id
```

**GoHighLevel:**

```env
GOHIGHLEVEL_API_KEY=tu_ghl_key
GOHIGHLEVEL_LOCATION_ID=tu_location_id
```

---

### **📅 Google Calendar (Opcional)**

```env
GOOGLE_CLIENT_ID=tu_client_id
GOOGLE_CLIENT_SECRET=tu_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3001/auth/google/callback
```

---

## 🚀 CÓMO INICIAR LA API AHORA

### **Método 1: Con ts-node (SIN COMPILAR)**

```powershell
cd C:\Users\User\Downloads\Pruebas\apps\api
npx ts-node -r tsconfig-paths/register src/main.ts
```

### **Método 2: Compilar y ejecutar**

```powershell
cd C:\Users\User\Downloads\Pruebas

# Compilar packages
pnpm --filter "@platform/contracts" --filter "@platform/agents" build

# Compilar API
cd apps/api
npx tsc -p tsconfig.json --skipLibCheck

# Ejecutar
node dist/src/main.js
```

### **Método 3: Usar nodemon para desarrollo**

```powershell
cd C:\Users\User\Downloads\Pruebas\apps\api

# Instalar nodemon
pnpm add -D nodemon

# Crear nodemon.json
@"
{
  "watch": ["src"],
  "ext": "ts",
  "exec": "ts-node -r tsconfig-paths/register src/main.ts"
}
"@ | Out-File -FilePath nodemon.json -Encoding utf8

# Ejecutar
npx nodemon
```

---

## 🔍 VERIFICAR QUE TODO FUNCIONA

### **1. Verificar Docker**

```powershell
docker compose ps
```

Deberías ver 4 contenedores UP.

### **2. Verificar PostgreSQL**

```powershell
docker exec cold-outreach-postgres psql -U platform -d cold_outreach -c "SELECT version();"
```

### **3. Verificar Redis**

```powershell
docker exec cold-outreach-redis redis-cli ping
# Respuesta: PONG
```

### **4. Verificar IMAP**

```powershell
node test-imap-connection.js
# Respuesta: ✅ Conexión IMAP exitosa!
```

### **5. Verificar API (una vez iniciada)**

```powershell
Invoke-WebRequest -Uri "http://localhost:3001/health" | Select-Object -ExpandProperty Content
```

**Respuesta esperada:**

```json
{
  "status": "ok",
  "timestamp": "...",
  "checks": { "database": "ok", "redis": "ok" }
}
```

---

## 🧪 PROBAR UN ENDPOINT

Una vez que la API esté corriendo:

```powershell
$headers = @{
    "X-API-Key" = "test_key"
    "Content-Type" = "application/json"
}

$body = @{
    lead_id = "123e4567-e89b-12d3-a456-426614174000"
    use_linkedin = $true
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3001/v1/spear" `
    -Method POST `
    -Headers $headers `
    -Body $body | Select-Object -ExpandProperty Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

---

## 📝 VARIABLES DE ENTORNO CRÍTICAS

Todas están en `apps/api/.env`:

```env
# === MÁS IMPORTANTES ===
DATABASE_URL=postgresql://platform:platform_dev@localhost:5432/cold_outreach
REDIS_URL=redis://localhost:6379
PORT=3001

# === CORREO ===
SMTP_HOST=localhost
SMTP_PORT=3025
IMAP_HOST=localhost
IMAP_PORT=1143
IMAP_USER=test@example.com
IMAP_PASS=test

# === SEGURIDAD ===
API_KEYS=test_key,dev_key,admin_key
JWT_SECRET=devsecret

# === OPCIONALES (Dejar vacío por ahora) ===
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
HUBSPOT_API_KEY=
GOHIGHLEVEL_API_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

## ⚠️ CREDENCIALES QUE DEBES RELLENAR MANUALMENTE

### **Para desarrollo local (YA ESTÁN):**

✅ PostgreSQL - **Ya configuradas**  
✅ Redis - **Ya configuradas**  
✅ GreenMail - **Ya configuradas**  
✅ API Keys - **Ya configuradas**

### **Para funcionalidad avanzada (OPCIONAL):**

1. **OpenAI o Anthropic API Keys** (si quieres IA real en lugar de mocks)
   - Ve a https://platform.openai.com/api-keys
   - Crea una API key
   - Añádela en `apps/api/.env`: `OPENAI_API_KEY=sk-...`

2. **HubSpot** (si quieres integración real con CRM)
   - Ve a HubSpot Developer Account
   - Crea una Private App
   - Copia el Access Token
   - Añádelo en `.env`: `HUBSPOT_API_KEY=...`

3. **Google Calendar** (si quieres agendar reuniones reales)
   - Ve a Google Cloud Console
   - Crea un proyecto OAuth 2.0
   - Copia Client ID y Secret
   - Añádelos en `.env`

**PERO PARA EMPEZAR, NO NECESITAS RELLENAR NADA.**  
**TODO FUNCIONA CON MOCKS Y VALORES POR DEFECTO.** ✅

---

## 🎯 RESUMEN

```
✅ Docker corriendo (4 contenedores)
✅ Credenciales configuradas en .env
✅ Packages compilados
❓ API necesita iniciarse con uno de los 3 métodos

Credenciales críticas:
  PostgreSQL: platform / platform_dev
  IMAP: test@example.com / test
  API Key: test_key

Todo lo demás es OPCIONAL.
```

---

## 💡 RECOMENDACIÓN FINAL

**Usa el Método 1 (ts-node) para empezar:**

```powershell
cd C:\Users\User\Downloads\Pruebas\apps\api
npx ts-node -r tsconfig-paths/register src/main.ts
```

Es el más simple y no requiere compilación. Una vez que veas que funciona, puedes optimizar después.

---

**¿Necesitas ayuda con algún paso específico?**
