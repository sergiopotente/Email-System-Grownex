# 📧 Configuración IMAP - Puertos Estándar

## ✅ Cambios Aplicados

### 1. **docker-compose.yml actualizado**

El servicio IMAP ahora expone tanto puertos personalizados como estándar:

```yaml
imap-server:
  ports:
    - '1143:3143' # IMAP no seguro (puerto personalizado)
    - '143:3143' # IMAP no seguro (puerto estándar) ✨ NUEVO
    - '1993:3993' # IMAPS seguro (puerto personalizado)
    - '993:3993' # IMAPS seguro (puerto estándar) ✨ NUEVO
    - '3025:3025' # SMTP alternativo
```

**Puertos disponibles:**

- `143` - IMAP estándar (sin SSL)
- `1143` - IMAP personalizado (sin SSL)
- `993` - IMAPS estándar (con SSL)
- `1993` - IMAPS personalizado (con SSL)

---

### 2. **.env creado con puerto estándar 143**

```env
# IMAP Configuration (GreenMail - Puerto estándar 143)
IMAP_HOST=localhost
IMAP_PORT=143
IMAP_SECURE=false
IMAP_USER=test@example.com
IMAP_PASSWORD=test
```

**Puedes elegir:**

- `IMAP_PORT=143` - Puerto estándar (recomendado)
- `IMAP_PORT=1143` - Puerto personalizado (si 143 está ocupado)

---

## 🧪 Verificación

### **Estado actual de los puertos:**

```
✅ Puerto 143 (IMAP estándar)  → 0.0.0.0:143
✅ Puerto 1143 (IMAP custom)   → 0.0.0.0:1143
✅ Puerto 993 (IMAPS estándar) → 0.0.0.0:993
✅ Puerto 1993 (IMAPS custom)  → 0.0.0.0:1993
```

---

## 🔍 Cómo Probar la Conexión IMAP

### **Opción 1: Usando PowerShell (telnet)**

```powershell
# Habilitar telnet si no está instalado
# dism /online /Enable-Feature /FeatureName:TelnetClient

# Conectar al puerto estándar 143
telnet localhost 143

# Deberías ver:
# * OK GreenMail IMAP Server ready

# Para salir: Ctrl+]  luego escribe "quit"
```

---

### **Opción 2: Usando Node.js (IMAP client)**

Crea un archivo `test-imap.js`:

```javascript
const Imap = require('imap');

const imap = new Imap({
  user: 'test@example.com',
  password: 'test',
  host: 'localhost',
  port: 143,
  tls: false,
});

imap.once('ready', () => {
  console.log('✅ Conexión IMAP exitosa!');
  imap.end();
});

imap.once('error', (err) => {
  console.error('❌ Error IMAP:', err);
});

imap.connect();
```

Ejecuta:

```powershell
npm install imap
node test-imap.js
```

---

### **Opción 3: Usando la API**

Una vez que la API esté corriendo (`pnpm dev:api`), puedes usar el worker de inbound que ya lee de IMAP:

```powershell
# Ver logs del worker
pnpm dev:workers
```

El worker `inbound` está configurado para:

1. Conectarse a IMAP usando las variables de `.env`
2. Leer emails cada cierto intervalo
3. Procesar respuestas con el clasificador AI

---

## 🔧 Comandos Útiles

### **Ver estado de Docker:**

```powershell
docker compose ps
```

### **Ver logs del IMAP server:**

```powershell
docker logs cold-outreach-imap -f
```

### **Verificar puertos específicos:**

```powershell
docker compose port imap-server 3143
```

### **Reiniciar solo el servicio IMAP:**

```powershell
docker compose restart imap-server
```

---

## 📝 Configuraciones Alternativas

### **Si el puerto 143 está ocupado:**

En `.env`:

```env
IMAP_PORT=1143
```

### **Si quieres usar IMAPS (seguro):**

En `.env`:

```env
IMAP_PORT=993
IMAP_SECURE=true
```

O el puerto personalizado:

```env
IMAP_PORT=1993
IMAP_SECURE=true
```

---

## 🎯 Integración con la API

El worker de inbound (`apps/workers/src/workers/inbound.worker.ts`) ya está configurado para leer las variables de entorno:

```typescript
const imapConfig = {
  user: process.env.IMAP_USER,
  password: process.env.IMAP_PASSWORD,
  host: process.env.IMAP_HOST,
  port: parseInt(process.env.IMAP_PORT || '143'),
  tls: process.env.IMAP_SECURE === 'true',
};
```

Una vez que inicies la API y los workers, el sistema automáticamente:

1. ✅ Conecta a IMAP en el puerto 143
2. ✅ Lee emails nuevos cada cierto tiempo
3. ✅ Clasifica respuestas (interesado, no interesado, neutro)
4. ✅ Intenta agendar reuniones si detecta interés
5. ✅ Registra todo en la base de datos

---

## 🐛 Troubleshooting

### **Error: "Connection refused" en puerto 143**

1. Verifica que Docker esté corriendo:

   ```powershell
   docker ps
   ```

2. Verifica que el contenedor IMAP esté UP:

   ```powershell
   docker compose ps imap-server
   ```

3. Reinicia el servicio:
   ```powershell
   docker compose restart imap-server
   ```

---

### **Error: "Port already in use"**

Si el puerto 143 ya está siendo usado por otro servicio (como un servidor de correo local):

**Opción A:** Usar el puerto personalizado 1143

```env
IMAP_PORT=1143
```

**Opción B:** Detener el otro servicio que usa el puerto 143

```powershell
# Ver qué proceso usa el puerto
Get-NetTCPConnection -LocalPort 143
```

---

### **Error: "Authentication failed"**

Verifica las credenciales en `.env`:

```env
IMAP_USER=test@example.com
IMAP_PASSWORD=test
```

Estas son las credenciales por defecto de GreenMail configuradas en `docker-compose.yml`.

---

## ✨ Resumen

```
✅ Docker Compose actualizado con puertos estándar
✅ Archivo .env creado con puerto 143
✅ Servicios Docker reiniciados
✅ Puertos IMAP verificados y funcionando

Puertos disponibles:
  📬 143  - IMAP estándar (sin SSL)
  📬 1143 - IMAP personalizado (sin SSL)
  🔐 993  - IMAPS estándar (con SSL)
  🔐 1993 - IMAPS personalizado (con SSL)
```

---

## 🎯 Próximos Pasos

1. **Inicia la API:**

   ```powershell
   pnpm dev:api
   ```

2. **Verifica que los workers se conecten a IMAP:**

   ```powershell
   pnpm dev:workers
   ```

3. **Envía un email de prueba a través de Mailhog** y verifica que el worker de inbound lo detecte.

---

**¡La configuración IMAP está lista!** 🎉
