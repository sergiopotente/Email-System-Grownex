# Script para iniciar la API con logs visibles

Write-Host "🚀 Iniciando API de Cold Email Outreach Platform..." -ForegroundColor Green
Write-Host ""

# Ir al directorio del proyecto
Set-Location $PSScriptRoot

# Verificar que Docker está corriendo
Write-Host "📦 Verificando Docker..." -ForegroundColor Yellow
try {
    $dockerStatus = docker ps 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Docker está corriendo" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Docker no está disponible. Por favor inicia Docker Desktop." -ForegroundColor Red
    exit 1
}

# Verificar servicios
Write-Host ""
Write-Host "🔍 Verificando servicios Docker..." -ForegroundColor Yellow
$containers = docker ps --format "{{.Names}}"
if ($containers -match "cold-outreach-postgres") {
    Write-Host "✅ PostgreSQL corriendo" -ForegroundColor Green
} else {
    Write-Host "❌ PostgreSQL no encontrado" -ForegroundColor Red
}
if ($containers -match "cold-outreach-redis") {
    Write-Host "✅ Redis corriendo" -ForegroundColor Green
} else {
    Write-Host "❌ Redis no encontrado" -ForegroundColor Red
}

Write-Host ""
Write-Host "🔨 Compilando y iniciando API..." -ForegroundColor Yellow
Write-Host "   Esto puede tomar 30-60 segundos..." -ForegroundColor Gray
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Iniciar API en modo desarrollo
pnpm dev:api

