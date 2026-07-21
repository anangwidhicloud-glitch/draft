@echo off
cd /d "%~dp0"
echo ==========================================
echo  SIPRIMA SOLUSI - Menjalankan Website
 echo ==========================================
if not exist node_modules (
  echo Menginstal dependensi...
  call npm install --registry=https://registry.npmjs.org/
  if errorlevel 1 goto error
)
echo Membuka server development...
call npm run dev
exit /b
:error
echo.
echo Terjadi kesalahan. Pastikan Node.js sudah terinstal.
pause
