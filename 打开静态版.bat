@echo off
chcp 936 >nul
cd /d "%~dp0"
echo ????? http://localhost:4173/lyric-grid/
start "" http://localhost:4173/lyric-grid/
node tools\serve-static.mjs
pause
