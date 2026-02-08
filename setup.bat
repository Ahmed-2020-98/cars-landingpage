@echo off
chcp 65001 >nul
echo ================================
echo   Installing dependencies...
echo ================================
npm install
echo.
echo ================================
echo   Starting development server...
echo ================================
npm run dev
pause
