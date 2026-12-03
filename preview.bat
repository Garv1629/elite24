@echo off
cd /d "%~dp0"
if not exist "node_modules" (
    if exist "elitestudio-main\node_modules" (
        if not exist "elitestudio-main\public" mkdir "elitestudio-main\public"
        if exist "public\cursor.png" if not exist "elitestudio-main\public\cursor.png" copy /Y "public\cursor.png" "elitestudio-main\public\cursor.png" >nul
        cd elitestudio-main
    ) else (
        echo Installing dependencies...
        call npm install
    )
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
