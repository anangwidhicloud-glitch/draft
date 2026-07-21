@echo off
cd /d "%~dp0"
echo ==========================================
echo  SIPRIMA SOLUSI - Build Produksi
 echo ==========================================
if not exist node_modules call npm install --registry=https://registry.npmjs.org/
call npm run build
if errorlevel 1 goto error
echo.
echo Build berhasil. File siap upload berada di folder dist.
pause
exit /b
:error
echo.
echo Build gagal. Periksa pesan error di atas.
pause
