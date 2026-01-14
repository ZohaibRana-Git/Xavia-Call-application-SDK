# SDK Ko Kaise Use Karein

## ⚠️ Important: Ye Source Project Hai

Ye folder SDK ka **source code** hai. Isko directly use nahi karna hai.

## ✅ Correct Way to Use SDK

### Step 1: SDK Build Karein

Is folder mein (source project):

```bash
# Saari SDKs build karein
npm run build:all

# Packages banayein
npm run pack:all
```

Ye files ban jayengi:
- `sdk/backend/webrtc-calling-server-1.0.0.tgz`
- `sdk/web/webrtc-calling-web-1.0.0.tgz`
- `sdk/mobile/webrtc-calling-mobile-1.0.0.tgz`

### Step 2: Naya Project Banayein

```bash
# Apne Desktop ya kahi aur naya folder banayein
mkdir my-webrtc-app
cd my-webrtc-app
npm init -y
```

### Step 3: SDK Install Karein

Apne **naye project** mein:

```bash
# Backend SDK (agar backend banana hai)
npm install C:\laragon\www\xavia-calling-backend/xavia-calling-backend/sdk/backend/webrtc-calling-server-1.0.0.tgz

# Web SDK (agar React web app banana hai)
npm install C:\laragon\www\xavia-calling-backend/xavia-calling-backend/sdk/web/webrtc-calling-web-1.0.0.tgz

# Mobile SDK (agar React Native app banana hai)
npm install C:\laragon\www\xavia-calling-backend/xavia-calling-backend/sdk/mobile/webrtc-calling-mobile-1.0.0.tgz
```

### Step 4: Use Karein

#### Backend Example (server.js)

```javascript
const { WebRTCServer } = require('@webrtc-calling/server');

const server = new WebRTCServer({
  port: 4009,
  turnConfig: {
    urls: ['turn:your-server.com:3478'],
    username: 'user',
    credential: 'pass'
  }
});

server.start(() => {
  console.log('Server running on port 4009');
});
```

#### React Web Example (App.jsx)

```javascript
import React from 'react';
import { useWebRTC } from '@webrtc-calling/web';

function VideoCall() {
  const { startCall, localStream, remoteStreams } = useWebRTC({
    serverUrl: 'http://localhost:4009',
    userId: 'user123',
    userName: 'John Doe'
  });

  return (
    <div>
      <button onClick={() => startCall({ type: 'video' })}>
        Start Call
      </button>
      {localStream && (
        <video
          autoPlay
          muted
          ref={ref => ref && (ref.srcObject = localStream)}
        />
      )}
    </div>
  );
}

export default VideoCall;
```

#### React Native Example (VideoScreen.jsx)

```javascript
import React from 'react';
import { View, Button } from 'react-native';
import { useWebRTCMobile, RTCView } from '@webrtc-calling/mobile';

function VideoScreen() {
  const { startCall, localStream } = useWebRTCMobile({
    serverUrl: 'http://your-server.com:4009',
    userId: 'user123',
    userName: 'John Doe'
  });

  return (
    <View>
      <RTCView stream={localStream} />
      <Button 
        title="Start Call" 
        onPress={() => startCall({ type: 'video' })} 
      />
    </View>
  );
}

export default VideoScreen;
```

## 📁 Project Structure

```
xavia-calling-backend/          ← Source project (ye folder)
├── sdk/
│   ├── backend/
│   │   └── webrtc-calling-server-1.0.0.tgz  ← Install ye
│   ├── web/
│   │   └── webrtc-calling-web-1.0.0.tgz     ← Install ye
│   └── mobile/
│       └── webrtc-calling-mobile-1.0.0.tgz  ← Install ye
└── ...

my-webrtc-app/                  ← Naya project (yaha use karein)
├── node_modules/
│   ├── @webrtc-calling/server/
│   ├── @webrtc-calling/web/
│   └── @webrtc-calling/mobile/
├── package.json
└── server.js
```

## 🚫 Galat Tarika (Don't Do This)

```bash
# ❌ Source project mein SDK install mat karein
cd xavia-calling-backend
npm install ./sdk/backend/webrtc-calling-server-1.0.0.tgz  # WRONG!
```

## ✅ Sahi Tarika (Do This)

```bash
# ✅ Naye project mein SDK install karein
cd my-webrtc-app
npm install ../xavia-calling-backend/sdk/backend/webrtc-calling-server-1.0.0.tgz  # CORRECT!
```

## 🔄 Development Workflow

1. **Source Project** (xavia-calling-backend):
   - SDK code edit karein
   - `npm run build:all` - Build karein
   - `npm run pack:all` - Package banayein

2. **Your Project** (my-webrtc-app):
   - SDK install karein
   - Apna code likhein
   - Use karein

## 📚 More Help

- [SDK Build Guide](./SDK-BUILD-GUIDE.md)
- [Quick Install Guide](./SDK-QUICK-INSTALL.md)
- [Complete Documentation](./SDK-COMPLETE-DOCUMENTATION.md)

---

**Summary:** Source project mein SDK develop karein, naye project mein use karein! 🚀
