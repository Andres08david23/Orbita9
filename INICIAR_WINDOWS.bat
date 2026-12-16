@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 servidor.py
goto salir
:python
python servidor.py
:salir
pause
