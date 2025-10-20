# Script para verificar el estado completo de la plataforma

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  🔍 VERIFICACIÓN DE LA PLATAFORMA COLD EMAIL OUTREACH         ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Función para verificar URL
function Test-Url {
    param([string]$url, [string]$name)
    
    try {
        $response = Invoke-WebRequest -Uri $url -TimeoutSec 3 -UseBasicParsing
        Write-Host "✅ $name" -ForegroundColor Green -NoNewline
        Write-Host " - $url" -ForegroundColor Gray
        return $true
    } catch {
        Write-Host "❌ $name" -ForegroundColor Red -NoNewline
        Write-Host " - $url" -ForegroundColor Gray
        return $false
    }
}

# 1. Docker Services
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "🐳 SERVICIOS DOCKER:" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

try {
    $containers = docker ps --format "{{.Names}}" 2>&1
    
    if ($containers -match "cold-outreach-postgres") {
        Write-Host "✅ PostgreSQL" -ForegroundColor Green -NoNewline
        Write-Host " - localhost:5432" -ForegroundColor Gray
    } else {
        Write-Host "❌ PostgreSQL" -ForegroundColor Red -NoNewline
        Write-Host " - NO CORRIENDO" -ForegroundColor Red
    }
    
    if ($containers -match "cold-outreach-redis") {
        Write-Host "✅ Redis" -ForegroundColor Green -NoNewline
        Write-Host " - localhost:6379" -ForegroundColor Gray
    } else {
        Write-Host "❌ Redis" -ForegroundColor Red -NoNewline
        Write-Host " - NO CORRIENDO" -ForegroundColor Red
    }
    
    if ($containers -match "cold-outreach-mailhog") {
        Write-Host "✅ Mailhog" -ForegroundColor Green -NoNewline
        Write-Host " - localhost:1025 & :8025" -ForegroundColor Gray
    } else {
        Write-Host "❌ Mailhog" -ForegroundColor Red -NoNewline
        Write-Host " - NO CORRIENDO" -ForegroundColor Red
    }
    
    if ($containers -match "cold-outreach-imap") {
        Write-Host "✅ IMAP Server" -ForegroundColor Green -NoNewline
        Write-Host " - localhost:1143" -ForegroundColor Gray
    } else {
        Write-Host "❌ IMAP Server" -ForegroundColor Red -NoNewline
        Write-Host " - NO CORRIENDO" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Docker no disponible" -ForegroundColor Red
}

Write-Host ""

# 2. Aplicaciones Node.js
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "⚙️  APLICACIONES NODE.JS:" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

$apiOk = Test-Url "http://localhost:3001/health" "API NestJS"
$webOk = Test-Url "http://localhost:3000" "Web Next.js"

Write-Host ""

# 3. Endpoints importantes
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "🌐 ENDPOINTS IMPORTANTES:" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

Test-Url "http://localhost:3001/api/docs" "Swagger UI (Documentación)" | Out-Null
Test-Url "http://localhost:8025" "Mailhog UI (Emails)" | Out-Null

Write-Host ""

# 4. Resumen
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "📊 RESUMEN:" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

if ($apiOk) {
    Write-Host ""
    Write-Host "🎉 ¡TODO FUNCIONA!" -ForegroundColor Green
    Write-Host ""
    Write-Host "   Puedes empezar a usar la plataforma:" -ForegroundColor White
    Write-Host "   • API Docs: " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:3001/api/docs" -ForegroundColor Cyan
    Write-Host "   • Web:      " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:3000" -ForegroundColor Cyan
    Write-Host "   • Mailhog:  " -NoNewline -ForegroundColor White
    Write-Host "http://localhost:8025" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "⚠️  API no disponible" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   Para iniciar la API, ejecuta:" -ForegroundColor White
    Write-Host "   .\START-API.ps1" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "   O en una terminal nueva:" -ForegroundColor White
    Write-Host "   pnpm dev:api" -ForegroundColor Cyan
    Write-Host ""
}

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""

