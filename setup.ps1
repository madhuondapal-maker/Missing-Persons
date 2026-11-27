# ============================================================
#   SMART MISSING DIARY - One-Click Setup Script
#   Run this in PowerShell from the project folder
# ============================================================

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   SMART MISSING DIARY - AI-Powered Missing Person Platform" -ForegroundColor Cyan
Write-Host "   Every Missing Person Deserves to Be Found." -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# --- Step 0: Auto-create .env if missing ---
if (-not (Test-Path ".env")) {
    Write-Host "[0/4] Creating .env configuration file..." -ForegroundColor White
    Copy-Item ".env.example" ".env"
    Write-Host "      .env created! (App runs in DEMO MODE by default)" -ForegroundColor Green
    Write-Host "      To enable real AI features, add your Gemini API key:" -ForegroundColor Yellow
    Write-Host "      Get a FREE key at: https://aistudio.google.com" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host "[0/4] .env file found." -ForegroundColor Green
}

# --- Step 1: Check Node.js ---
Write-Host "[1/4] Checking Node.js..." -ForegroundColor White
try {
    $nodeVer = node --version 2>&1
    Write-Host "      Node.js found: $nodeVer" -ForegroundColor Green
} catch {
    Write-Host ""
    Write-Host " ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host " Please install it from: https://nodejs.org" -ForegroundColor Yellow
    Write-Host " Download the LTS version, install it, then run this script again." -ForegroundColor Yellow
    Start-Process "https://nodejs.org"
    Read-Host " Press Enter to exit"
    exit 1
}

# --- Step 2: Install packages ---
Write-Host ""
Write-Host "[2/4] Installing packages (takes 1-3 minutes on first run)..." -ForegroundColor White
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host " ERROR: npm install failed. Check your internet connection." -ForegroundColor Red
    Read-Host " Press Enter to exit"
    exit 1
}
Write-Host "      Packages installed!" -ForegroundColor Green

# --- Step 3: Setup database ---
Write-Host ""
Write-Host "[3/4] Setting up database..." -ForegroundColor White
npx prisma db push
node prisma/seed.js
Write-Host "      Database ready with 5 demo cases!" -ForegroundColor Green

# --- Step 4: Start server and open browser ---
Write-Host ""
Write-Host "[4/4] Starting server..." -ForegroundColor White
Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "   APP IS RUNNING!" -ForegroundColor Green
Write-Host ""
Write-Host "   Open this in your browser:" -ForegroundColor White
Write-Host "   --> http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""

Start-Sleep -Seconds 2
Start-Process "http://localhost:3000"
npm run dev
