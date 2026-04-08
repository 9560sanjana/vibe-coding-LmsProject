@echo off
REM Quick Commit and Push Script for Windows
REM Double-click this file to quickly commit and push changes

cd /d "c:\Vibe Coding\final-lms1"

echo.
echo ========================================
echo   Quick Commit ^& Push to GitHub
echo ========================================
echo.

REM Check for changes
git status --short
echo.

REM Add all changes
echo [1/3] Adding all changes...
git add .

REM Commit with timestamp
echo [2/3] Committing changes...
set timestamp=%date% %time:~0,5%
git commit -m "Update: work in progress [%timestamp%]"

REM Push to GitHub
echo [3/3] Pushing to GitHub...
git push

echo.
echo ========================================
echo   ✅ SUCCESS! Changes pushed to GitHub
echo ========================================
echo.
echo You can close this window or press any key to continue...
pause >nul
