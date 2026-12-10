@echo off
setlocal EnableExtensions
title DailyLedger - Local Testing Server

set "PATH=C:\Program Files\nodejs;%PATH%"

if exist "%~dp0package.json" (
  cd /d "%~dp0"
) else if exist "%~dp0sololedger\package.json" (
  cd /d "%~dp0sololedger"
) else (
  echo [ERROR] Could not find DailyLedger package.json near "%~dp0".
  pause
  exit /b 1
)

echo ========================================================
echo   DailyLedger - Local Static Production Launcher
echo ========================================================
echo Working folder: %CD%
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found in PATH or C:\Program Files\nodejs.
  echo Please install Node.js LTS from https://nodejs.org/
  pause
  exit /b 1
)

for /f "tokens=*" %%v in ('node -v') do echo Node.js version: %%v

if not exist "node_modules" (
  echo [1/3] Installing dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

echo [1/3] Running financial calculator unit tests...
call node --test tests\calculators.test.ts
if errorlevel 1 (
  echo [ERROR] Calculator unit tests failed.
  pause
  exit /b 1
)

set "NEED_BUILD=0"
if /i "%~1"=="rebuild" set "NEED_BUILD=1"
if not exist "out\index.html" set "NEED_BUILD=1"

if "%NEED_BUILD%"=="1" (
  echo [2/3] Building static Next.js production export ^(out/^)...
  call npm.cmd run build
  if errorlevel 1 (
    echo [ERROR] Build failed.
    pause
    exit /b 1
  )
) else (
  echo [2/3] Existing static build ^(out/^) detected.
  echo       Tip: Run "test-sololedger.bat rebuild" after code edits.
)

set "PORT=3000"
if not "%~2"=="" set "PORT=%~2"

echo.
echo [3/3] Starting DailyLedger static preview on http://localhost:%PORT% ...
echo.
echo   Key URLs to inspect in your browser:
echo   - Home:              http://localhost:%PORT%
echo   - All 12 Tools:      http://localhost:%PORT%/tools
echo   - Invoice Builder:   http://localhost:%PORT%/tools/free-invoice-generator
echo   - Expense Tracker:   http://localhost:%PORT%/tools/expense-deduction-tracker
echo   - Margin ^& Stripe:   http://localhost:%PORT%/tools/profit-margin-markup-calculator
echo   - 1099 Tax Calc:     http://localhost:%PORT%/tools/self-employment-tax-calculator
echo   - 20 State LLC Fees: http://localhost:%PORT%/llc-costs
echo   - 24 Side Hustles:   http://localhost:%PORT%/side-hustles
echo   - Guides:            http://localhost:%PORT%/guides
echo   - Analytics Hub:     http://localhost:%PORT%/analytics
echo   - About ^& Policies:  http://localhost:%PORT%/about
echo   - Sitemap XML:       http://localhost:%PORT%/sitemap.xml
echo.
echo   Press Ctrl+C to stop the preview server.
echo ========================================================
echo.

if /i not "%DAILYLEDGER_NO_BROWSER%"=="1" (
  start "" /b cmd /c "ping -n 4 127.0.0.1 >nul & start "" http://localhost:%PORT%"
)

call npx.cmd --yes serve@latest out -l %PORT%
if errorlevel 1 (
  echo.
  echo [ERROR] Server stopped unexpectedly. If port %PORT% is busy, run:
  echo         test-sololedger.bat run 3001
  pause
  exit /b 1
)
