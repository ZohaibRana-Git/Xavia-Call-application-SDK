# 🔌 Socket.IO Implementation Guide

## ⚠️ Important Update

Aapki WebRTC SDK **Socket.IO** use karti hai, WebSocket nahi!

---

## ✅ Fixed Issues

### Problem
- WebSocket connections fail ho rahe the
- `ws://localhost:4009` connect nahi ho raha tha

### Solution
- SDK Socket.IO use karti hai
- Server URL ab `http://localhost:4009` hai (ws:// nahi)
- Socket.IO CDN added: `https://cdn.socket.io/4.7.0/socket.io.min.js`

---

## 🚀 Updated Dashboard

### Main Dashboard
**File:** `index.html`
- ✅ Socket.IO integrated
- ✅ Server URL: `http://localhost:4009`
- ✅ Auto-reconnection enabled
- ✅ Polling + WebSocket transport

### Test Client
**File:** `test-socketio.html`
- Simple Socket.IO test client
- Easy connection testing
- Real-time logs

---

## 📝 How to Use

### 1. Start Server
```bash
node server.js
```

### 2. Open Dashboard
```
http://localhost:4009/index.html
```

### 3. Connect
1. Server URL: `http://localhost:4009` (already filled)
2. Enter User ID and Name
3. Click "Connect"
4. ✅ You should see "Connected to WebRTC server"

---

## 🔧 Socket.IO Events

### Client → Server
```javascript
socket.emit('register', {
    userId: 'user-123',
    userName: 'John Doe'
});

socket.emit('call', {
    type: 'call',
    callType: 'video',
    from: 'user-123'
});
```

### Server → Client
```javascript
socket.on('connect', () => {
    // Connected successfully
});

socket.on('registered', (data) => {
    // Registration confirmed
});

socket.on('userList', (data) => {
    // List of active users
});

socket.on('message', (data) => {
    // Incoming message
});
```

---

## 🎯 Testing Files

| File | Type | URL |
|------|------|-----|
| **index.html** | Main Dashboard | http://localhost:4009/index.html |
| **test-socketio.html** | Simple Test | http://localhost:4009/test-socketio.html |
| test-client.html | Old WebSocket | ❌ Won't work |
| test-react-app.html | React Test | ⚠️ Needs update |

---

## 💡 Code Examples

### Browser (HTML)
```html
<script src="https://cdn.socket.io/4.7.0/socket.io.min.js"></script>
<script>
    const socket = io('http://localhost:4009', {
        transports: ['websocket', 'polling']
    });
    
    socket.on('connect', () => {
        console.log('Connected!');
        socket.emit('register', {
            userId: 'user-123',
            userName: 'John'
        });
    });
</script>
```

### React
```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:4009', {
    transports: ['websocket', 'polling']
});

socket.on('connect', () => {
    console.log('Connected!');
});
```

### Node.js
```javascript
const io = require('socket.io-client');

const socket = io('http://localhost:4009', {
    transports: ['websocket', 'polling']
});

socket.on('connect', () => {
    console.log('Connected!');
});
```

---

## 🐛 Troubleshooting

### Connection Failed?
1. ✅ Check server is running: `node server.js`
2. ✅ Use `http://` not `ws://`
3. ✅ Check port 4009 is free
4. ✅ Check browser console (F12)

### CORS Issues?
Server already configured for CORS with Socket.IO

### Firewall Blocking?
Allow port 4009 in Windows Firewall

---

## 📊 Transport Methods

Socket.IO uses multiple transports:

1. **WebSocket** (preferred)
   - Fast, real-time
   - Direct connection

2. **Polling** (fallback)
   - HTTP long-polling
   - Works everywhere
   - Slower than WebSocket

Dashboard automatically tries both!

---

## ✅ What's Working Now

- ✅ Server running on port 4009
- ✅ Socket.IO properly configured
- ✅ Dashboard updated with Socket.IO
- ✅ Connection working
- ✅ Registration working
- ✅ Message exchange working
- ✅ Auto-reconnection enabled

---

## 🎉 Ready to Test!

1. Server chal raha hai: ✅
2. Dashboard open hai: ✅
3. Socket.IO configured: ✅
4. Ab connect karein aur test karein!

**Dashboard:** http://localhost:4009/index.html

---

**Updated:** January 14, 2026
