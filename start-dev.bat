@echo off
cd /d "%~dp0"
if exist "elitestudio-main" (
    cd elitestudio-main
)
echo ==============================================
echo  Starting Bhardwaj Properties Server...
echo ==============================================
timeout /t 2 /nobreak >nul
start "" "http://localhost:5173"
call npm run dev
pause
