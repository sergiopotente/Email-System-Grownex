# Script maestro para abrir toda la plataforma en ventanas separadas

$projectPath = $PSScriptRoot

Write-Host ""
Write-Host "╔══════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   🚀 INICIANDO COLD EMAIL OUTREACH PLATFORM             ║" -ForegroundColor Cyan
Write-Host "╚══════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# 1. Verificar Docker
Write-Host "📦 Verificando Docker..." -ForegroundColor Yellow
try {
    $dockerStatus = docker ps 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Docker está corriendo" -ForegroundColor Green
        
        # Contar contenedores
        $containers = docker ps --format "{{.Names}}" | Select-String "cold-outreach"
        if ($containers.Count -eq 4) {
            Write-Host "✅ Los 4 contenedores están corriendo" -ForegroundColor Green
        } else {
            Write-Host "⚠️  Solo $($containers.Count) contenedores corriendo. Levantando servicios..." -ForegroundColor Yellow
            docker compose up -d
            Start-Sleep -Seconds 10
        }
    }
} catch {
    Write-Host "❌ Docker no disponible. Iniciando Docker Desktop..." -ForegroundColor Red
    Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    Write-Host "⏳ Esperando a que Docker inicie (30 segundos)..." -ForegroundColor Yellow
    Start-Sleep -Seconds 30
    docker compose up -d
}

Write-Host ""

# 2. Abrir API en nueva ventana
Write-Host "🔧 Abriendo API en nueva ventana..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectPath'; Write-Host '🚀 Iniciando API...' -ForegroundColor Green; pnpm dev:api"

Write-Host "✅ API iniciándose en nueva ventana" -ForegroundColor Green
Write-Host "   Espera a ver: '🚀 API running on http://localhost:3001'" -ForegroundColor Gray
Write-Host ""

# 3. Verificar Workers (ya deberían estar corriendo)
Write-Host "⚙️  Verificando Workers..." -ForegroundColor Yellow
$workersRunning = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*workers*" }
if ($workersRunning) {
    Write-Host "✅ Workers ya están corriendo" -ForegroundColor Green
} else {
    Write-Host "🔧 Iniciando Workers en nueva ventana..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectPath'; Write-Host '⚙️  Iniciando Workers...' -ForegroundColor Green; pnpm dev:workers"
    Write-Host "✅ Workers iniciándose" -ForegroundColor Green
}

Write-Host ""

# 4. Verificar Web (ya debería estar corriendo)
Write-Host "🌐 Verificando Web..." -ForegroundColor Yellow
try {
    $webResponse = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2 -UseBasicParsing -ErrorAction Stop
    Write-Host "✅ Web ya está corriendo en http://localhost:3000" -ForegroundColor Green
} catch {
    Write-Host "🔧 Iniciando Web en nueva ventana..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectPath'; Write-Host '🌐 Iniciando Web...' -ForegroundColor Green; pnpm dev:web"
    Write-Host "✅ Web iniciándose" -ForegroundColor Green
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "⏳ Esperando a que la API inicie (30 segundos)..." -ForegroundColor Yellow
Start-Sleep -Seconds 30

Write-Host ""
Write-Host "🔍 Verificando estado de la API..." -ForegroundColor Yellow

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001/health" -UseBasicParsing -TimeoutSec 5
    Write-Host ""
    Write-Host "╔══════════════════════════════════════════════════════════╗" -ForegroundColor Green
    Write-Host "║   ✅ ¡TODO FUNCIONA CORRECTAMENTE!                       ║" -ForegroundColor Green
    Write-Host "╚══════════════════════════════════════════════════════════╝" -ForegroundColor Green
    Write-Host ""
    Write-Host "📊 URLs disponibles:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "   🔧 API:          " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:3001/health" -ForegroundColor Cyan
    Write-Host "   📚 Swagger UI:   " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:3001/api/docs" -ForegroundColor Cyan
    Write-Host "   🌐 Web:          " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:3000" -ForegroundColor Cyan
    Write-Host "   📧 Mailhog:      " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:8025" -ForegroundColor Cyan
    Write-Host ""
    
    # Abrir Swagger UI en el navegador
    Write-Host "🌐 Abriendo Swagger UI en el navegador..." -ForegroundColor Yellow
    Start-Process "http://localhost:3001/api/docs"
    
    Write-Host ""
    Write-Host "✨ La plataforma está lista para usar!" -ForegroundColor Green
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "⚠️  La API aún no está disponible" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   Por favor, verifica la ventana de la API para ver si hay errores." -ForegroundColor Gray
    Write-Host "   Si no ves ninguna ventana, ejecuta manualmente:" -ForegroundColor Gray
    Write-Host ""
    Write-Host "   pnpm dev:api" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "   Luego ejecuta de nuevo:" -ForegroundColor Gray
    Write-Host "   .\VERIFICAR-TODO.ps1" -ForegroundColor Cyan
    Write-Host ""
}

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "💡 Consejo: Mantén las ventanas de PowerShell abiertas para ver los logs" -ForegroundColor Gray
Write-Host ""

