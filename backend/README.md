# Backend - Node.js Server

This folder contains the Node.js backend server for the WebRTC application.

## Files
- `server.js` - Main WebRTC server with Socket.IO
- `package.json` - Node.js dependencies
- `test-full-integration.js` - Integration tests
- `run-all-tests.js` - Test runner

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
node server.js
```

The server will run on http://localhost:4009

## Features
- WebRTC signaling server
- Socket.IO for real-time communication
- REST API endpoints
- User registration and management
