const { WebRTCServer } = require('@webrtc-calling/server');
const express = require('express');
const path = require('path');

const app = express();

// Serve static files from webapplication folder
app.use(express.static(path.join(__dirname, '../webapplication')));

// WebRTC Server initialize karein
const webrtcServer = new WebRTCServer({
  port: 4009,
  turnConfig: {
    urls: ['turn:your-server.com:3478'],
    username: 'webrtcuser',
    credential: 'password123'
  }
});

// Express app ke saath integrate karein
webrtcServer.initialize(app);

// Additional REST API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Simple signaling relay for direct P2P
const connectedUsers = new Map();

webrtcServer.io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
  
  socket.on('register', (data) => {
    connectedUsers.set(data.userId, socket.id);
    console.log(`User registered: ${data.userId} -> ${socket.id}`);
  });
  
  socket.on('signal', (data) => {
    const targetSocketId = connectedUsers.get(data.to);
    if (targetSocketId) {
      webrtcServer.io.to(targetSocketId).emit('signal', {
        from: data.from || 'unknown',
        type: data.type,
        offer: data.offer,
        answer: data.answer,
        candidate: data.candidate
      });
      console.log(`Signal relayed: ${data.type} to ${data.to}`);
    }
  });
  
  socket.on('disconnect', () => {
    for (const [userId, socketId] of connectedUsers.entries()) {
      if (socketId === socket.id) {
        connectedUsers.delete(userId);
        console.log(`User disconnected: ${userId}`);
      }
    }
  });
});

// Server start karein
webrtcServer.start(() => {
  console.log('WebRTC Server running on port 4009');
  console.log('API Docs: http://localhost:4009/api-docs');
});
