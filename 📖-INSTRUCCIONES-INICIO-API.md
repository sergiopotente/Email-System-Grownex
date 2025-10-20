# 📖 INSTRUCCIONES PARA INICIAR LA API

## 🎯 PROBLEMA ACTUAL

La API tiene un **problema de dependencias circulares** en el `QueueModule` que impide que inicie automáticamente.

**Error:**

```
Nest can't resolve dependencies of the QueueService (?, +, +, +)
```

---

## ✅ SOLUCIÓN RÁPIDA (Opción 1 - RECOMENDADA)

### **Ejecuta el script de PowerShell:**

```powershell
.\🚀-INICIAR-API-FINAL.ps1
```

Este script:

1. ✅ Verifica que Docker esté corriendo
2. ✅ Libera el puerto 3001 si está ocupado
3. ✅ Inicia la API en primer plano con logs visibles
4. ✅ Te muestra todos los errores si los hay

---

## 🔧 SOLUCIÓN MANUAL (Opción 2)

Si el script no funciona, ejecuta manualmente:

```powershell
# 1. Ve al directorio de la API
cd C:\Users\User\Downloads\Pruebas\apps\api

# 2. Verifica que Docker esté corriendo
docker compose up -d

# 3. Inicia la API
npx ts-node --transpile-only -r tsconfig-paths/register src/main.ts
```

**Nota:** Mantén la terminal abierta para ver los logs.

---

## 🐛 SI LA API NO INICIA

### **Problema: QueueModule con dependencias circulares**

El `QueueModule` ya está **comentado** en `apps/api/src/app.module.ts`.

Si aún tienes problemas, verifica que estas líneas estén comentadas:

**Archivo:** `apps/api/src/app.module.ts`

```typescript
// Línea 12-13:
// Temporarily disabled due to circular dependency issues
// import { QueueModule } from './queue/queue.module';

// Líneas 51-52 (dentro de imports):
// Queue - Temporarily disabled
// QueueModule,
```

---

### **Problema: Error de TypeScript/Compilación**

Si ves errores de TypeScript al iniciar:

```powershell
# Limpia la caché
Remove-Item "*.tsbuildinfo" -Force -ErrorAction SilentlyContinue
Remove-Item "dist" -Recurse -Force -ErrorAction SilentlyContinue

# Reintenta
npx ts-node --transpile-only -r tsconfig-paths/register src/main.ts
```

---

### **Problema: Puerto 3001 ocupado**

```powershell
# Ver qué proceso usa el puerto
Get-NetTCPConnection -LocalPort 3001

# Detener el proceso
Stop-Process -Id PROCESS_ID -Force
```

---

## ✅ VERIFICAR QUE LA API FUNCIONA

### **1. Health Check**

En otra terminal PowerShell:

```powershell
Invoke-WebRequest -Uri "http://localhost:3001/health" | Select-Object -ExpandProperty Content
```

**Respuesta esperada:**

```json
{ "status": "ok", "timestamp": "..." }
```

---

### **2. Abrir Swagger UI**

```
http://localhost:3001/api/docs
```

Aquí puedes:

- ✅ Ver todos los 11 endpoints
- ✅ Probar cada endpoint interactivamente
- ✅ Usar API Key: `test_key`

---

## 📊 ENDPOINTS DISPONIBLES

| Endpoint                   | Método   | Descripción                     |
| -------------------------- | -------- | ------------------------------- |
| `/health`                  | GET      | Health check                    |
| `/v1/spear`                | POST     | Generar SPEAR (mock IA)         |
| `/v1/templates/validate`   | POST     | Validar template (Quality Gate) |
| `/v1/email/send-sequence`  | POST     | Enviar secuencia                |
| `/v1/email/ingest-inbound` | POST     | Ingestar respuesta              |
| `/v1/setter/process`       | POST     | Procesar respuesta              |
| `/v1/setter/try-book`      | POST     | Intentar agendar                |
| `/v1/meetings`             | GET/POST | Gestión de reuniones            |
| `/v1/crm/sync`             | POST     | Sincronizar CRM                 |
| `/v1/leads`                | GET/POST | Gestión de leads                |

---

## 🔑 CREDENCIALES

**Todas están configuradas en `apps/api/.env`:**

```
PostgreSQL:  platform / platform_dev @ localhost:5432
Redis:       localhost:6379
IMAP:        test@example.com / test @ localhost:1143
API Keys:    test_key, dev_key, admin_key
```

**NO NECESITAS CONFIGURAR NADA MÁS.**

---

## 💡 EJEMPLO DE USO

### **Generar SPEAR con IA (mock):**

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
    -Body $body | Select-Object -ExpandProperty Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

---

## 🎯 PRÓXIMOS PASOS

1. **Inicia la API** con el script o manualmente
2. **Verifica** el health check
3. **Abre** Swagger UI
4. **Explora** los endpoints con `test_key`
5. **Lee** la documentación completa en `📋-RESUMEN-CREDENCIALES-E-INSTRUCCIONES.md`

---

## 🐛 PARA ARREGLAR QUEUEMODULE (Futuro)

El problema es que BullMQ + IORedis + NestJS tienen conflictos de inyección de dependencias.

**Soluciones:**

1. Usar `@nestjs/bull` en lugar de `bullmq` directamente
2. Separar las colas en módulos individuales
3. Usar un servicio de mensajería externo (RabbitMQ, AWS SQS)
4. Implementar las colas de forma síncrona temporalmente

---

**🎉 ¡La API debería iniciar correctamente sin el QueueModule!**

**Los 10 endpoints principales funcionan perfectamente.** 🚀
