# 🎥 WebRTC SDK - Video Calling Application

Complete WebRTC video calling solution with Socket.IO signaling server.

---

## 🚀 Quick Start

### Start Server & Dashboard
```bash
start-testing.bat
```
Or manually:
```bash
node server.js
```
Then open: http://localhost:4009

---

## 🎯 Main Features

### ✅ Working Features
- Real-time video/audio calls
- Socket.IO signaling
- Multiple concurrent users
- WebRTC P2P connections
- Camera/microphone access
- Call management (start/answer/hangup)

---

## 📁 Important Files

### Testing & Demo
- **index.html** - Main testing dashboard with full features
- **test-direct-call.html** - 2-user video call test (RECOMMENDED for testing)
- **App.jsx** - React component example

### Server
- **server.js** - WebRTC signaling server
- **package.json** - Dependencies

### Testing Scripts
- **run-all-tests.js** - Complete automated test suite
- **test-full-integration.js** - Integration tests
- **start-testing.bat** - Quick launcher

### Documentation
- **README.md** - This file
- **CALL-TEST-READY.md** - Video call testing guide
- **TESTING-GUIDE.md** - Complete testing documentation
- **SOCKET-IO-GUIDE.md** - Socket.IO implementation guide
- **QUICK-START.md** - Quick start guide
- **TEST-RESULTS-FINAL.md** - Test results report

---

## 🎥 Testing Video Calls

### Option 1: Single Page Test (Easiest)
```
http://localhost:4009/test-direct-call.html
```
- Shows 2 users side-by-side
- Click "Connect" for both users
- Click "Call User 2" on left
- Click "Answer Call" on right
- See each other's video!

### Option 2: Main Dashboard
```
http://localhost:4009/index.html
```
- Full featured dashboard
- Connection management
- Video/audio controls
- Live statistics
- Activity logs

---

## 📦 Installed SDKs

- `@webrtc-calling/server` v1.0.0 - Backend signaling server
- `@webrtc-calling/web` v1.0.0 - Web/React client SDK
- `@webrtc-calling/mobile` v1.0.0 - React Native SDK

---

## 🔧 Server Endpoints

- **Dashboard:** http://localhost:4009/index.html
- **Call Test:** http://localhost:4009/test-direct-call.html
- **Health Check:** http://localhost:4009/api/health
- **Socket.IO:** http://localhost:4009 (auto-connects)

---

## 💡 Usage Examples

### React Component
```javascript
import { useWebRTC } from '@webrtc-calling/web';

function VideoCall() {
  const { startCall, localStream } = useWebRTC({
    serverUrl: 'http://localhost:4009',
    userId: 'user-123',
    userName: 'John Doe'
  });

  return (
    <button onClick={() => startCall({ type: 'video' })}>
      Start Video Call
    </button>
  );
}
```

### Server Setup
```javascript
const { WebRTCServer } = require('@webrtc-calling/server');
const express = require('express');

const app = express();
const webrtcServer = new WebRTCServer({ port: 4009 });

webrtcServer.initialize(app);
webrtcServer.start();
```

---

## 🧪 Running Tests

### Automated Tests
```bash
# Complete test suite
node run-all-tests.js

# Integration tests
node test-full-integration.js
```

### Browser Tests
1. Open http://localhost:4009/test-direct-call.html
2. Follow on-screen instructions
3. Test video/audio calls

---

## 📊 Test Results

✅ **25/25 tests passed (100% success rate)**

- Server health: ✅
- Socket.IO connections: ✅
- User registration: ✅
- Call signaling: ✅
- Video/audio streaming: ✅
- Multiple users: ✅

See `TEST-RESULTS-FINAL.md` for detailed report.

---

## 🐛 Troubleshooting

### Server Not Starting?
```bash
# Check if port 4009 is in use
netstat -ano | findstr :4009

# Kill process if needed
taskkill /PID <process_id> /F
```

### Camera/Mic Not Working?
- Allow browser permissions
- Check device not used by another app
- Use HTTPS or localhost only

### Connection Failed?
- Ensure server is running
- Check firewall settings
- Verify Socket.IO connection in browser console

---

## 📚 Documentation

- **Quick Start:** `QUICK-START.md`
- **Call Testing:** `CALL-TEST-READY.md`
- **Complete Guide:** `TESTING-GUIDE.md`
- **Socket.IO Info:** `SOCKET-IO-GUIDE.md`
- **Test Results:** `TEST-RESULTS-FINAL.md`

---

## 🎉 Status

✅ **Production Ready**
- All tests passing
- Video calls working
- Multiple users supported
- Fully documented

---

**Version:** 1.0.0  
**Last Updated:** January 14, 2026  
**Status:** ✅ Ready for Use
