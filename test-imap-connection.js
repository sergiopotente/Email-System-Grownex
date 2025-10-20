#!/usr/bin/env node

/**
 * Script de prueba rápido para verificar la conexión IMAP
 * Usa variables de entorno del archivo .env
 */

const net = require('net');

// Leer configuración del .env
const fs = require('fs');
const path = require('path');

let config = {
  host: 'localhost',
  port: 143,
};

try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const lines = envContent.split('\n');
    
    lines.forEach(line => {
      if (line.startsWith('IMAP_HOST=')) {
        config.host = line.split('=')[1].trim();
      }
      if (line.startsWith('IMAP_PORT=')) {
        config.port = parseInt(line.split('=')[1].trim());
      }
    });
  }
} catch (err) {
  console.warn('⚠️  No se pudo leer .env, usando valores por defecto');
}

console.log('\n📧 Probando conexión IMAP...\n');
console.log(`   Host: ${config.host}`);
console.log(`   Puerto: ${config.port}\n`);

const client = new net.Socket();
let dataReceived = '';

client.setTimeout(5000);

client.on('connect', () => {
  console.log('✅ Socket TCP conectado');
});

client.on('data', (data) => {
  dataReceived += data.toString();
  
  if (dataReceived.includes('OK') || dataReceived.includes('IMAP')) {
    console.log('✅ Servidor IMAP respondió correctamente:\n');
    console.log(`   ${dataReceived.trim()}\n`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🎉 Conexión IMAP exitosa!\n');
    console.log('   La API podrá conectarse sin problemas.\n');
    
    client.end();
    process.exit(0);
  }
});

client.on('timeout', () => {
  console.error('❌ Timeout: El servidor no respondió en 5 segundos\n');
  console.error('   Verifica que Docker esté corriendo:');
  console.error('   docker compose ps\n');
  client.destroy();
  process.exit(1);
});

client.on('error', (err) => {
  console.error('❌ Error de conexión:\n');
  console.error(`   ${err.message}\n`);
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error('\n🔍 Troubleshooting:\n');
  console.error('   1. Verifica que Docker esté corriendo:');
  console.error('      docker compose ps\n');
  console.error('   2. Verifica el servicio IMAP:');
  console.error('      docker logs cold-outreach-imap\n');
  console.error('   3. Reinicia el servicio:');
  console.error('      docker compose restart imap-server\n');
  
  if (err.code === 'ECONNREFUSED') {
    console.error('   4. Si el puerto 143 está ocupado, usa el puerto 1143:');
    console.error('      Edita .env y cambia IMAP_PORT=1143\n');
  }
  
  process.exit(1);
});

client.on('close', () => {
  if (!dataReceived) {
    console.error('❌ Conexión cerrada sin recibir datos\n');
    process.exit(1);
  }
});

// Conectar
try {
  client.connect(config.port, config.host);
} catch (err) {
  console.error('❌ Error al conectar:', err.message);
  process.exit(1);
}

