@echo off
title MM STORE Server
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js not found. Opening index.html directly...
  start "" "index.html"
  exit /b
)
start "" "http://localhost:3000"
node server.mjs
pause
