@echo off
title MugreRadar - servidor de desarrollo
set "PATH=C:\Users\PetrichorGD\tools\nodejs;%PATH%"
cd /d "%~dp0"
echo ============================================
echo   MugreRadar - iniciando servidor Expo...
echo   Escanea el codigo QR con la app Expo Go
echo ============================================
npx.cmd expo start
pause
