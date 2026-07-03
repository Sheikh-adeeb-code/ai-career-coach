@echo off
title AI Career Coach Vercel Deployer
echo ======================================================
echo 🚀 AI Career Coach Vercel Deployment Assistant
echo ======================================================
echo.
echo Step 1: Logging into Vercel...
echo Please follow the instructions to log in (select GitHub or Email).
echo.
powershell -ExecutionPolicy Bypass -Command "npx -y vercel login"
echo.
echo ======================================================
echo Step 2: Deploying to Production...
echo.
powershell -ExecutionPolicy Bypass -Command "npx -y vercel --prod --yes"
echo.
echo ======================================================
echo Deployment process complete! Copy the deployment URL
echo listed above to view your live website.
echo.
echo Press any key to close this window.
pause > nul
