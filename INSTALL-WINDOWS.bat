@echo off
cd /d "%~dp0"
echo ==========================================
echo  SIPRIMA SOLUSI - Instalasi Dependensi
echo ==========================================
echo Registry yang digunakan:
call npm config get registry

echo.
echo Membersihkan instalasi lama...
if exist node_modules rmdir /s /q node_modules

 echo Menginstal dependensi dari registry publik npm...
call npm install --registry=https://registry.npmjs.org/
if errorlevel 1 goto error

echo.
echo Instalasi berhasil.
echo Jalankan MULAI-WINDOWS.bat atau npm run dev
pause
exit /b

:error
echo.
echo Instalasi gagal. Pastikan koneksi ke registry.npmjs.org tidak diblokir.
pause
exit /b 1
