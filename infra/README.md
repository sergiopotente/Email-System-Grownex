# Infraestructura Local

Configuración de servicios con Docker Compose para desarrollo.

## Servicios

### Core Services (siempre activos)

1. **PostgreSQL 15** (puerto 5432)
   - Usuario: `platform`
   - Password: `platform_dev`
   - DB: `cold_outreach`
   - Extensiones: uuid-ossp, pgcrypto, vector

2. **Redis 7** (puerto 6379)
   - Persistencia: AOF enabled
   - Sin password en desarrollo

3. **Mailhog** (SMTP + Web UI)
   - SMTP: `localhost:1025`
   - Web UI: http://localhost:8025
   - Almacenamiento: maildir

4. **GreenMail IMAP Server** (puerto 1143)
   - IMAP: `localhost:1143`
   - Usuario: `test@example.com`
   - Password: `test`

### Debug Tools (profile: debug)

5. **pgAdmin 4** (puerto 5050)
   - http://localhost:5050
   - Email: `admin@example.com`
   - Password: `admin`

6. **Redis Commander** (puerto 8081)
   - http://localhost:8081

## Uso Rápido

```bash
# Desde raíz del proyecto
pnpm docker:up

# O desde /infra
make up
```

## Comandos Útiles

```bash
# Ver logs en tiempo real
make logs

# Shell de Postgres
make db-shell

# Shell de Redis
make redis-shell

# Enviar email de prueba
make test-email

# Verificar salud de servicios
make health

# Backup de DB
make backup-db

# Limpiar todo (⚠️ BORRA DATOS)
make clean
```

## URLs de Acceso

- **Mailhog UI**: http://localhost:8025
- **pgAdmin** (debug): http://localhost:5050
- **Redis Commander** (debug): http://localhost:8081

## Conexión desde Apps

### Postgres

```bash
DATABASE_URL=postgresql://platform:platform_dev@localhost:5432/cold_outreach
```

### Redis

```bash
REDIS_URL=redis://localhost:6379
```

### SMTP (Mailhog)

```bash
SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_USER=
SMTP_PASSWORD=
```

### IMAP (GreenMail)

```bash
IMAP_HOST=localhost
IMAP_PORT=1143
IMAP_USER=test@example.com
IMAP_PASSWORD=test
```

## Troubleshooting

### Puerto ya en uso

```bash
# Ver qué proceso usa el puerto
netstat -an | grep 5432

# Cambiar puerto en docker-compose.yml
ports:
  - '5433:5432'  # Usar 5433 en host
```

### Servicios no inician

```bash
# Ver logs completos
docker compose logs

# Reiniciar desde cero
make down-volumes
make up
```

### Base de datos corrupta

```bash
# Eliminar volumen y recrear
docker compose down -v
docker compose up -d postgres
```

## Volúmenes

Los datos persisten en volúmenes Docker:

- `postgres-data`: Datos de PostgreSQL
- `redis-data`: Datos de Redis (AOF)
- `mailhog-data`: Emails almacenados
- `pgadmin-data`: Config de pgAdmin

Para limpiar volúmenes:

```bash
make down-volumes
```

## Redes

Todos los servicios están en la red `cold-outreach-network` y pueden comunicarse entre sí usando nombres de servicio como hostname.

Ejemplo desde API:

```typescript
// Conectar a Postgres
const db = new Pool({
  host: 'postgres', // Nombre del servicio
  port: 5432,
  // ...
});
```

## Producción

⚠️ **Este setup es solo para desarrollo**. Para producción:

- Usar servicios managed (RDS, ElastiCache, etc.)
- Configurar SSL/TLS
- Usar secrets manager
- Implementar backups automáticos
- Configurar monitoring y alertas
- Rate limiting por IP
- Firewall rules restrictivas
