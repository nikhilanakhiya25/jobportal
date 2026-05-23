@echo off
start "Backend Server" cmd /k "cd /d %~dp0 && node server.js"
timeout /t 5 /nobreak >nul
node test-analytics.js
