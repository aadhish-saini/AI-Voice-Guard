@echo off
title AI Voice Guard - Backend Server
cd /d "%~dp0\.."

echo ========================================================
echo Starting AI Voice Guard Backend Server...
echo ========================================================

if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
) else (
    echo [WARNING] Virtual environment not found in .\venv. Using system Python...
)

cd backend
python run_backend.py
pause
