@echo off
cd /d "%~dp0"
echo Sarivon Auto Builder v4 - open http://localhost:8000
python -m http.server 8000
pause
