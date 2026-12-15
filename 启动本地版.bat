@echo off
chcp 936 >nul
cd /d "%~dp0"
echo 即将启动完整版本地开发服务器（首次运行前请先执行 npm install）
npm run dev
pause
