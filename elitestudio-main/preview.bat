@echo off
cd /d "%~dp0"
if not exist "public" mkdir "public"
if exist "..\public\cursor.png" if not exist "public\cursor.png" copy /Y "..\public\cursor.png" "public\cursor.png" >nul
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)
echo ===================================================
echo   Bhardwaj Properties - Live Local Preview
echo ===================================================
echo.
echo Starting Vite Dev Server on http://localhost:5173 ...
echo.
start "Bhardwaj Properties - Vite Server" cmd /k "npm run dev -- --port 5173 --host"
powershell -NoProfile -Command "for ($i=0; $i -lt 60; $i++) { try { $r = Invoke-WebRequest -Uri 'http://localhost:5173' -UseBasicParsing -TimeoutSec 1; exit 0 } catch { Start-Sleep -Milliseconds 500 } }; exit 1"
start "" "http://localhost:5173"
