# Script final para iniciar la API Cold Email Outreach

Write-Host "`n╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                                ║" -ForegroundColor Cyan
Write-Host "║  🚀 INICIANDO API - Cold Email Outreach Platform              ║" -ForegroundColor Cyan
Write-Host "║                                                                ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Verificar Docker
Write-Host "📦 Verificando Docker..." -ForegroundColor Yellow
try {
    $dockerStatus = docker ps 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Docker está corriendo`n" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Docker no está corriendo. Iniciándolo...`n" -ForegroundColor Red
    Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    Write-Host "⏳ Espera 30 segundos a que Docker inicie...`n" -ForegroundColor Yellow
    Start-Sleep -Seconds 30
}

# Verificar puerto 3001
Write-Host "🔍 Verificando puerto 3001..." -ForegroundColor Yellow
$port3001 = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue
if ($port3001) {
    Write-Host "⚠️  Puerto 3001 está ocupado. Liberándolo...`n" -ForegroundColor Yellow
    $processId = $port3001.OwningProcess
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
    Write-Host "✅ Puerto 3001 liberado`n" -ForegroundColor Green
} else {
    Write-Host "✅ Puerto 3001 disponible`n" -ForegroundColor Green
}

# Ir al directorio de la API
$apiPath = "$PSScriptRoot\apps\api"
Set-Location $apiPath

Write-Host "📂 Directorio: $apiPath" -ForegroundColor Gray
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "🚀 Iniciando la API de NestJS...`n" -ForegroundColor Green
Write-Host "   Este proceso se ejecutará en primer plano." -ForegroundColor Gray
Write-Host "   Verás los logs de la aplicación aquí." -ForegroundColor Gray
Write-Host "   Para detener la API, presiona Ctrl+C`n" -ForegroundColor Gray
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "⏳ Iniciando en 3 segundos..." -ForegroundColor Yellow
Start-Sleep -Seconds 3
Write-Host ""

# Iniciar la API
npx ts-node --transpile-only -r tsconfig-paths/register src/main.ts


