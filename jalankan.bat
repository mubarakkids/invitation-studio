@echo off
cd /d "%~dp0"
set /p ADMIN_EMAIL="Email admin: "
set /p ADMIN_PASSWORD="Password admin: "
if "%ADMIN_EMAIL%"=="" goto selesai
if "%ADMIN_PASSWORD%"=="" goto selesai
pocketbase.exe superuser upsert "%ADMIN_EMAIL%" "%ADMIN_PASSWORD%"
start "" http://127.0.0.1:8090/admin.html
pocketbase.exe serve
:selesai
pause
