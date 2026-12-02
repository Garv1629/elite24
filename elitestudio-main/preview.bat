@echo off
cd /d "%~dp0"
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
