npm run dev@echo off
echo Installing Galgotias Tech Council Website...
echo.

echo Step 1: Installing Node.js dependencies...
call npm install

echo.
echo Step 2: Starting development server...
echo.
echo The website will open at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause