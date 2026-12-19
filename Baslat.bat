@echo off
chcp 65001 >nul
title Gunluk Gelisim Merkezi
cd /d "%~dp0"
echo Günlük Gelişim Merkezi başlatılıyor...
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
