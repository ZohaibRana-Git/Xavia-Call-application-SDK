@echo off
cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     WebRTC SDK - Testing Dashboard Launcher               ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🚀 Starting WebRTC Server...
echo.

start "WebRTC Server" cmd /k "cd backend && node server.js"

timeout /t 3 /nobreak >nul

echo.
echo ✅ Server started on http://localhost:4009
echo.
echo 🌐 Opening Testing Dashboard...
echo.

start http://localhost:4009/index.html

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                    DASHBOARD OPENED                        ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 💡 Dashboard URL: http://localhost:4009/index.html
echo 📊 Server Health: http://localhost:4009/api/health
echo.
echo Press any key to exit...
pause >nul
