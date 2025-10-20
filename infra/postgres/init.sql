-- Initialization script for PostgreSQL
-- Ejecutado automáticamente al crear el contenedor

-- Habilitar extensiones
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Verificar conexión
SELECT 'PostgreSQL initialized successfully with extensions: uuid-ossp, pgcrypto, vector' AS status;

-- Nota: Las migraciones de tablas se ejecutarán desde la API con un migration tool
-- Este script solo habilita extensiones necesarias

