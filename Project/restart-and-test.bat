@echo off
echo Restarting backend server...
cd "c:\Users\anakhiya nikhil\OneDrive\Desktop\MCA SEM 4\Job-Portal\Project\backend"
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul
start "Backend Server" cmd /k "node server.js"
echo Waiting for server to start...
timeout /t 5 /nobreak >nul
cd "c:\Users\anakhiya nikhil\OneDrive\Desktop\MCA SEM 4\Job-Portal\Project"
node test-recruiter-all.js

