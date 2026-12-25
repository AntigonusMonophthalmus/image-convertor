@echo off
echo Starting Rust Image Converter...
echo.

:: Try to find Python first
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using Python server...
    start http://localhost:3000
    python -m http.server 3000
    goto :eof
)

:: Try Node.js npx serve
where npx >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using Node.js server...
    start http://localhost:3000
    npx serve -l 3000 .
    goto :eof
)

:: Fallback message
echo Error: Neither Python nor Node.js found.
echo Please install Python or Node.js to run this app.
pause