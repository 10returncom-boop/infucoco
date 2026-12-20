@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ================================================
echo  infucoco 本機預覽
echo  網站根目錄：%~dp0
echo  預覽網址：http://127.0.0.1:8931/index-v2.html
echo  關閉這個視窗即停止預覽
echo ================================================
start "" http://127.0.0.1:8931/index-v2.html
python -m http.server 8931 --bind 127.0.0.1
pause
