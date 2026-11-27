# ============================================================
#   SMART MISSING DIARY - Start Server (after first setup)
#   Run this every time you want to open the app
# ============================================================

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   SMART MISSING DIARY - Starting Server..." -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Opening browser at: http://localhost:3000" -ForegroundColor Green
Write-Host "   Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

Start-Sleep -Seconds 1
Start-Process "http://localhost:3000"
npm run dev
