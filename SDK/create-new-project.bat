@echo off
setlocal enabledelayedexpansion

echo ========================================
echo WebRTC SDK - New Project Setup
echo ========================================
echo.

REM Get project name
set /p PROJECT_NAME="Enter project name (e.g., my-webrtc-app): "
if "%PROJECT_NAME%"=="" (
    echo Error: Project name cannot be empty!
    pause
    exit /b 1
)

REM Get project location
set /p PROJECT_PATH="Enter project location (e.g., C:\Users\YourName\Desktop): "
if "%PROJECT_PATH%"=="" (
    echo Error: Project path cannot be empty!
    pause
    exit /b 1
)

set FULL_PATH=%PROJECT_PATH%\%PROJECT_NAME%

echo.
echo Creating project at: %FULL_PATH%
echo.

REM Create project directory
if exist "%FULL_PATH%" (
    echo Error: Directory already exists!
    pause
    exit /b 1
)

mkdir "%FULL_PATH%"
cd /d "%FULL_PATH%"

REM Initialize npm project
echo Initializing npm project...
call npm init -y

REM Get current SDK path
set SDK_PATH=%~dp0

REM Install SDKs
echo.
echo Installing WebRTC SDKs...
echo.

echo [1/3] Installing Backend SDK...
call npm install "%SDK_PATH%webrtc-calling-server-1.0.0.tgz"

echo [2/3] Installing Web SDK...
call npm install "%SDK_PATH%webrtc-calling-web-1.0.0.tgz"

echo [3/3] Installing Mobile SDK...
call npm install "%SDK_PATH%webrtc-calling-mobile-1.0.0.tgz"

REM Create example files
echo.
echo Creating example files...

REM Backend example
(
echo const { WebRTCServer } = require^('@webrtc-calling/server'^);
echo const express = require^('express'^);
echo.
echo const app = express^(^);
echo.
echo // WebRTC Server initialize karein
echo const webrtcServer = new WebRTCServer^({
echo   port: 4009,
echo   turnConfig: {
echo     urls: ['turn:your-server.com:3478'],
echo     username: 'webrtcuser',
echo     credential: 'password123'
echo   }
echo }^);
echo.
echo // Express app ke saath integrate karein
echo webrtcServer.initialize^(app^);
echo.
echo // Additional REST API routes
echo app.get^('/api/health', ^(req, res^) =^> {
echo   res.json^({ status: 'ok', message: 'Server is running' }^);
echo }^);
echo.
echo // Server start karein
echo webrtcServer.start^(^(^) =^> {
echo   console.log^('WebRTC Server running on port 4009'^);
echo   console.log^('API Docs: http://localhost:4009/api-docs'^);
echo }^);
) > server.js

REM React example
(
echo import React from 'react';
echo import { useWebRTC } from '@webrtc-calling/web';
echo.
echo function VideoCallApp^(^) {
echo   const { startCall, localStream, remoteStreams } = useWebRTC^({
echo     serverUrl: 'http://localhost:4009',
echo     userId: 'user-' + Date.now^(^),
echo     userName: 'John Doe'
echo   }^);
echo.
echo   return ^(
echo     ^<div^>
echo       ^<button onClick={^(^) =^> startCall^({ type: 'video' }^)}^>
echo         Start Call
echo       ^</button^>
echo     ^</div^>
echo   ^);
echo }
echo.
echo export default VideoCallApp;
) > App.jsx

REM README
(
echo # %PROJECT_NAME%
echo.
echo WebRTC Calling Application
echo.
echo ## Setup Complete!
echo.
echo ### Run Backend Server
echo ```bash
echo node server.js
echo ```
echo.
echo ### Use in React
echo ```javascript
echo import VideoCallApp from './App';
echo ```
echo.
echo ### Installed SDKs
echo - @webrtc-calling/server
echo - @webrtc-calling/web
echo - @webrtc-calling/mobile
echo.
echo ### Documentation
echo See SDK documentation in node_modules/@webrtc-calling/
) > README.md

echo.
echo ========================================
echo PROJECT CREATED SUCCESSFULLY!
echo ========================================
echo.
echo Project Location: %FULL_PATH%
echo.
echo Files Created:
echo - server.js         (Backend example)
echo - App.jsx           (React example)
echo - README.md         (Documentation)
echo.
echo Next Steps:
echo 1. cd "%FULL_PATH%"
echo 2. node server.js
echo.
echo ========================================
pause
