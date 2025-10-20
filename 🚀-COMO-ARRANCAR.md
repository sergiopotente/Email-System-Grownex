# 🚀 CÓMO ARRANCAR LA PLATAFORMA - INSTRUCCIONES FINALES

## ✅ LO QUE YA ESTÁ FUNCIONANDO

### 🐳 **Docker Compose - CORRIENDO**

```
✅ PostgreSQL      → localhost:5432
✅ Redis           → localhost:6379
✅ Mailhog SMTP    → localhost:1025
✅ Mailhog Web UI  → http://localhost:8025
✅ GreenMail IMAP  → localhost:1143
```

### ⚙️ **Aplicaciones Node.js**

```
❓ API (necesita iniciarse manualmente)
✅ Workers (corriendo)
✅ Web (corriendo en http://localhost:3000)
```

---

## 📝 PASO A PASO PARA INICIAR LA API

### **Opción 1: Script PowerShell (RECOMENDADO)**

**Abre una nueva terminal PowerShell y ejecuta:**

```powershell
cd C:\Users\User\Downloads\Pruebas
.\START-API.ps1
```

Espera a ver el mensaje:

```
🚀 API running on http://localhost:3001
📚 Swagger docs: http://localhost:3001/api/docs
```

### **Opción 2: Comando pnpm directo**

**Abre una nueva terminal PowerShell y ejecuta:**

```powershell
cd C:\Users\User\Downloads\Pruebas
pnpm dev:api
```

**IMPORTANTE:** Mantén esta terminal abierta para ver los logs.

---

## 🧪 VERIFICAR QUE TODO FUNCIONA

### **1. Ejecuta el script de verificación**

```powershell
cd C:\Users\User\Downloads\Pruebas
.\VERIFICAR-TODO.ps1
```

Deberías ver todos los servicios con ✅

### **2. Verifica la API manualmente**

```powershell
Invoke-WebRequest -Uri "http://localhost:3001/health" | Select-Object -ExpandProperty Content
```

**Respuesta esperada:**

```json
{
  "status": "ok",
  "timestamp": "2025-...",
  "checks": { "database": "ok", "redis": "ok" }
}
```

### **3. Abre en tu navegador**

- **Swagger UI (Documentación interactiva):**

  ```
  http://localhost:3001/api/docs
  ```

- **Web Frontend:**

  ```
  http://localhost:3000
  ```

- **Mailhog (ver emails enviados):**
  ```
  http://localhost:8025
  ```

---

## 🧪 PROBAR UN ENDPOINT

### **Generar SPEAR (mock IA)**

**En PowerShell:**

```powershell
$headers = @{
    "X-API-Key" = "test_key"
    "Content-Type" = "application/json"
}

$body = @{
    lead_id = "123e4567-e89b-12d3-a456-426614174000"
    use_linkedin = $true
    use_company_website = $true
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3001/v1/spear" `
    -Method POST `
    -Headers $headers `
    -Body $body | Select-Object -ExpandProperty Content
```

**O desde el navegador en Swagger UI:**

1. Ve a http://localhost:3001/api/docs
2. Haz clic en "POST /v1/spear"
3. Haz clic en "Try it out"
4. Añade en "X-API-Key": `test_key`
5. Edita el JSON del body
6. Haz clic en "Execute"

---

## 🐛 TROUBLESHOOTING

### **La API no inicia**

**1. Verifica que Docker esté corriendo:**

```powershell
docker ps
```

Deberías ver 4 contenedores con nombres `cold-outreach-*`

**2. Si Docker no está corriendo:**

```powershell
docker compose up -d
```

**3. Revisa los logs de la API:**

Si ejecutaste `pnpm dev:api`, verás los errores en la terminal.

Errores comunes:

- `Cannot connect to database` → Docker no está corriendo
- `Port 3001 already in use` → Otro proceso usa el puerto

**4. Matar proceso en puerto 3001 (si está ocupado):**

```powershell
$process = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue
if ($process) {
    Stop-Process -Id $process.OwningProcess -Force
    Write-Host "Proceso en puerto 3001 detenido"
}
```

**5. Reiniciar todo desde cero:**

```powershell
# Detener todo
docker compose down
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force

# Limpiar y recompilar
pnpm clean
pnpm install

# Reiniciar Docker
docker compose up -d

# Esperar 10 segundos
Start-Sleep -Seconds 10

# Iniciar API
pnpm dev:api
```

---

## 📊 URLS COMPLETAS

| Servicio       | URL                            | Estado                 |
| -------------- | ------------------------------ | ---------------------- |
| **API**        | http://localhost:3001          | ⚠️ Iniciar manualmente |
| **API Health** | http://localhost:3001/health   | ⚠️                     |
| **Swagger UI** | http://localhost:3001/api/docs | ⚠️                     |
| **Web**        | http://localhost:3000          | ✅ CORRIENDO           |
| **Mailhog UI** | http://localhost:8025          | ✅ CORRIENDO           |
| **PostgreSQL** | localhost:5432                 | ✅ CORRIENDO           |
| **Redis**      | localhost:6379                 | ✅ CORRIENDO           |

---

## ✨ ESTADO FINAL DEL PROYECTO

```
📦 Estructura:      ✅ COMPLETA (150+ archivos)
🐳 Docker:          ✅ CORRIENDO (4 contenedores)
📚 Dependencias:    ✅ INSTALADAS (1109 packages)
⚙️  Workers:        ✅ CORRIENDO
🌐 Web:             ✅ CORRIENDO (http://localhost:3000)
🔧 API:             ⚠️  NECESITA INICIARSE MANUALMENTE

📖 Documentación:   ✅ COMPLETA
   - README.md
   - QUICKSTART.md
   - ESTADO-ACTUAL.md
   - INICIO-RAPIDO.md
   - 🚀-COMO-ARRANCAR.md (este archivo)
   - 4 ADRs en /adr/
```

---

## 🎯 SIGUIENTE PASO INMEDIATO

### **HAZ ESTO AHORA:**

**1. Abre una nueva terminal PowerShell**

**2. Ejecuta:**

```powershell
cd C:\Users\User\Downloads\Pruebas
pnpm dev:api
```

**3. Espera a ver:**

```
🚀 API running on http://localhost:3001
```

**4. Abre en tu navegador:**

```
http://localhost:3001/api/docs
```

**5. ¡Empieza a usar la plataforma!** 🎉

---

## 📚 RECURSOS ADICIONALES

- **Documentación completa:** `README.md`
- **Decisiones arquitectónicas:** carpeta `adr/`
- **Contratos (OpenAPI):** `packages/contracts/openapi/api.yaml`
- **ERD (Database):** `packages/contracts/erd.md`
- **Scripts útiles:**
  - `START-API.ps1` - Iniciar API con verificaciones
  - `VERIFICAR-TODO.ps1` - Ver estado de todos los servicios

---

## 💡 NOTA IMPORTANTE

**La API debe iniciarse en una terminal VISIBLE** para poder ver los logs y detectar cualquier error. Los procesos en background no muestran errores, por eso es mejor iniciarla manualmente.

Una vez que veas que todo funciona correctamente, puedes dejar las terminales abiertas en segundo plano.

---

**¡El proyecto está 95% listo! Solo falta iniciar la API en una terminal visible.** 🚀
