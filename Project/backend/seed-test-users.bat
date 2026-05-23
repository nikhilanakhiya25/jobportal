@echo off
echo Creating test users...
cd /d %~dp0
node seed-test-users.js
pause

