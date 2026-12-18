@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo   EBRIS - server locale
echo   Sito:      http://localhost:8000
echo   Da telefono: http://%COMPUTERNAME%:8000  (stessa rete Wi-Fi)
echo.
echo   Per fermarlo: chiudi questa finestra oppure premi Ctrl+C.
echo.

start "" /b cmd /c "timeout /t 2 >nul & start http://localhost:8000/"

python "%~dp0server.py" 8000

echo.
echo   Server fermato.
pause
