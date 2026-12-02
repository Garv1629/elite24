@echo off
cd /d "%~dp0"
if exist "elitestudio-main\node_modules" (
    cd elitestudio-main
)
echo ===================================================
echo   Al-Barkat Estate Agents - Live Local Preview
echo ===================================================
echo.
echo Starting Vite Dev Server...
echo.
timeout /t 2 /nobreak >nul
start "" "http://localhost:5173"
call npm run dev
pause
