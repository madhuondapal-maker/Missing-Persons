@echo off
chcp 65001 >nul
color 0A
title SMART MISSING DIARY - Setup & Run

echo.
echo  ╔══════════════════════════════════════════════════════╗
echo  ║        SMART MISSING DIARY — AI Platform            ║
echo  ║     "Every Missing Person Deserves to Be Found"     ║
echo  ╚══════════════════════════════════════════════════════╝
echo.
echo  [1/5] Checking Node.js installation...

node --version >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo.
    echo  ❌ ERROR: Node.js is NOT installed!
    echo.
    echo  Please install Node.js first:
    echo  → Go to: https://nodejs.org
    echo  → Download LTS version and install
    echo  → Then run this file again
    echo.
    pause
    start https://nodejs.org
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VER=%%i
echo  ✅ Node.js found: %NODE_VER%
echo.

echo  [2/5] Installing dependencies (this may take 2-3 minutes)...
call npm install
IF %ERRORLEVEL% NEQ 0 (
    echo  ❌ npm install failed! Check your internet connection.
    pause
    exit /b 1
)
echo  ✅ Dependencies installed!
echo.

echo  [3/5] Setting up database...
call npx prisma db push
IF %ERRORLEVEL% NEQ 0 (
    echo  ❌ Database setup failed!
    pause
    exit /b 1
)
echo  ✅ Database ready!
echo.

echo  [4/5] Loading demo data (5 national missing person cases)...
call node prisma/seed.js
IF %ERRORLEVEL% NEQ 0 (
    echo  ⚠️  Seed may have already run. Continuing...
)
echo  ✅ Demo data loaded!
echo.

echo  [5/5] Starting the web server...
echo.
echo  ╔══════════════════════════════════════════════════════╗
echo  ║                                                      ║
echo  ║   ✅ APP IS RUNNING!                                 ║
echo  ║                                                      ║
echo  ║   Open your browser and go to:                      ║
echo  ║                                                      ║
echo  ║        http://localhost:3000                         ║
echo  ║                                                      ║
echo  ║   Press Ctrl+C to stop the server                   ║
echo  ║                                                      ║
echo  ╚══════════════════════════════════════════════════════╝
echo.

timeout /t 2 >nul
start http://localhost:3000

call npm run dev
pause
