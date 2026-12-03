@echo off
cd /d "%~dp0"
echo Artist Now - publish to Firebase project artistnow-web
echo.
where npm >nul 2>nul || (echo Node.js is not installed. Install it from https://nodejs.org and run this again. & goto end)

echo [1/4] Installing packages...
call npm ci || goto failed

echo [2/4] Building the site...
call npm run build || goto failed

echo [3/4] Signing in to Firebase...
call npx -y firebase-tools@15 login || goto failed

echo [4/4] Ready to publish. This updates the LIVE website.
set "ok="
set /p ok="Type YES to publish: "
if /i not "%ok%"=="YES" (echo Cancelled. Nothing was published. & goto end)
call npx -y firebase-tools@15 deploy --only hosting --project artistnow-web || goto failed
echo.
echo Done. Check https://artistnow.in
goto end

:failed
echo.
echo Something failed. Copy the messages above and send them to Claude.

:end
echo.
pause
