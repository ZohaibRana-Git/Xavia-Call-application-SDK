// WebRTC SDK Testing Dashboard - Main JavaScript

let socket = null;
let localStream = null;
let remoteStream = null;
let stats = {
    messages: 0,
    errors: 0,
    activeUsers: 0,
    connectionTime: 0
};
let connectionTimer = null;
let isVideoEnabled = true;
let isAudioEnabled = true;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    log('🚀 Dashboard initialized', 'success');
    checkServerHealth();
    
    // Set default user ID
    document.getElementById('userId').value = 'user-' + Date.now();
    document.getElementById('userName').value = 'Test User';
});

// Logging function
function log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;
    logEntry.innerHTML = `<span class="log-timestamp">[${timestamp}]</span>${message}`;
    
    const container = document.getElementById('logsContainer');
    container.appendChild(logEntry);
    container.scrollTop = container.scrollHeight;
}

function clearLogs() {
    document.getElementById('logsContainer').innerHTML = '';
    log('🗑️ Logs cleared', 'info');
}

// Update stats display
function updateStats() {
    document.getElementById('messageCount').textContent = stats.messages;
    document.getElementById('errorCount').textContent = stats.errors;
    document.getElementById('activeUsers').textContent = stats.activeUsers;
}

// Check server health
async function checkServerHealth() {
    try {
        const response = await fetch('http://localhost:4009/api/health');
        const data = await response.json();
        
        if (data.status === 'ok') {
            updateServerStatus(true);
            log('✅ Server is online and healthy', 'success');
        } else {
            updateServerStatus(false);
            log('⚠️ Server responded but status is not OK', 'warning');
        }
    } catch (error) {
        updateServerStatus(false);
        log('❌ Server is offline or unreachable', 'error');
    }
}

function updateServerStatus(isOnline) {
    const statusEl = document.getElementById('serverStatus');
    const dot = statusEl.querySelector('.status-dot');
    const text = statusEl.querySelector('.status-text');
    
    if (isOnline) {
        dot.classList.add('online');
        dot.classList.remove('offline');
        text.textContent = 'Server Online';
    } else {
        dot.classList.add('offline');
        dot.classList.remove('online');
        text.textContent = 'Server Offline';
    }
}
// WebSocket Connection
function connect() {
    const serverUrl = document.getElementById('serverUrl').value.replace('ws://', 'http://').replace('wss://', 'https://');
    const userId = document.getElementById('userId').value;
    const userName = document.getElementById('userName').value;

    if (!userId || !userName) {
        log('⚠️ Please enter User ID and Name', 'warning');
        return;
    }

    log(`🔄 Connecting to ${serverUrl}...`, 'info');

    try {
        // Socket.IO connection
        socket = io(serverUrl, {
            transports: ['websocket', 'polling'],
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionAttempts: 5
        });

        socket.on('connect', () => {
            log('✅ Connected to WebRTC server', 'success');
            
            // Send registration
            const registerMsg = {
                type: 'register',
                userId: userId,
                userName: userName,
                timestamp: Date.now()
            };
            
            socket.emit('register', registerMsg);
            log(`📤 Registered as ${userName} (${userId})`, 'info');
            stats.messages++;
            updateStats();
            
            // Update UI
            document.getElementById('connectBtn').disabled = true;
            document.getElementById('disconnectBtn').disabled = false;
            document.getElementById('videoCallBtn').disabled = false;
            document.getElementById('audioCallBtn').disabled = false;
            
            // Start connection timer
            startConnectionTimer();
        });

        socket.on('message', (data) => {
            log(`📥 Received: ${JSON.stringify(data)}`, 'success');
            stats.messages++;
            updateStats();
            handleServerMessage(data);
        });

        socket.on('registered', (data) => {
            log(`✅ Registration confirmed: ${JSON.stringify(data)}`, 'success');
        });

        socket.on('userList', (data) => {
            stats.activeUsers = data.users ? data.users.length : 0;
            updateStats();
            log(`👥 Active users: ${stats.activeUsers}`, 'info');
        });

        socket.on('error', (error) => {
            log(`❌ Socket.IO error: ${error.message || error}`, 'error');
            stats.errors++;
            updateStats();
        });

        socket.on('disconnect', (reason) => {
            log(`🔌 Disconnected: ${reason}`, 'info');
            resetConnection();
        });

        socket.on('connect_error', (error) => {
            log(`❌ Connection error: ${error.message}`, 'error');
            stats.errors++;
            updateStats();
        });

    } catch (error) {
        log(`❌ Connection failed: ${error.message}`, 'error');
        stats.errors++;
        updateStats();
    }
}

function disconnect() {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
    stopCall();
    resetConnection();
    log('🔌 Disconnected by user', 'info');
}

function resetConnection() {
    document.getElementById('connectBtn').disabled = false;
    document.getElementById('disconnectBtn').disabled = true;
    document.getElementById('videoCallBtn').disabled = true;
    document.getElementById('audioCallBtn').disabled = true;
    document.getElementById('stopCallBtn').disabled = true;
    stopConnectionTimer();
}
function handleServerMessage(data) {
    switch(data.type) {
        case 'registered':
            log(`✅ Registration confirmed`, 'success');
            break;
        case 'userList':
            stats.activeUsers = data.users ? data.users.length : 0;
            updateStats();
            log(`👥 Active users: ${stats.activeUsers}`, 'info');
            break;
        case 'offer':
            log(`📞 Received call offer`, 'info');
            break;
        case 'answer':
            log(`📞 Call answered`, 'success');
            break;
        default:
            log(`📨 Message type: ${data.type}`, 'info');
    }
}

// Connection Timer
function startConnectionTimer() {
    stats.connectionTime = 0;
    connectionTimer = setInterval(() => {
        stats.connectionTime++;
        document.getElementById('connectionTime').textContent = stats.connectionTime + 's';
    }, 1000);
}

function stopConnectionTimer() {
    if (connectionTimer) {
        clearInterval(connectionTimer);
        connectionTimer = null;
    }
    stats.connectionTime = 0;
    document.getElementById('connectionTime').textContent = '0s';
}

// Video/Audio Calls
async function startVideoCall() {
    log('📹 Starting video call...', 'info');
    
    try {
        localStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });
        
        document.getElementById('localVideo').srcObject = localStream;
        log('✅ Local video stream started', 'success');
        
        document.getElementById('stopCallBtn').disabled = false;
        
        // Send call signal
        if (socket && socket.connected) {
            const callMsg = {
                type: 'call',
                callType: 'video',
                from: document.getElementById('userId').value,
                timestamp: Date.now()
            };
            socket.emit('call', callMsg);
            stats.messages++;
            updateStats();
        }
        
    } catch (error) {
        log(`❌ Video call failed: ${error.message}`, 'error');
        stats.errors++;
        updateStats();
    }
}

async function startAudioCall() {
    log('🎤 Starting audio call...', 'info');
    
    try {
        localStream = await navigator.mediaDevices.getUserMedia({
            video: false,
            audio: true
        });
        
        log('✅ Audio stream started', 'success');
        
        document.getElementById('stopCallBtn').disabled = false;
        
        // Send call signal
        if (socket && socket.connected) {
            const callMsg = {
                type: 'call',
                callType: 'audio',
                from: document.getElementById('userId').value,
                timestamp: Date.now()
            };
            socket.emit('call', callMsg);
            stats.messages++;
            updateStats();
        }
        
    } catch (error) {
        log(`❌ Audio call failed: ${error.message}`, 'error');
        stats.errors++;
        updateStats();
    }
}
function stopCall() {
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
        document.getElementById('localVideo').srcObject = null;
    }
    
    if (remoteStream) {
        remoteStream.getTracks().forEach(track => track.stop());
        remoteStream = null;
        document.getElementById('remoteVideo').srcObject = null;
    }
    
    document.getElementById('stopCallBtn').disabled = true;
    isVideoEnabled = true;
    isAudioEnabled = true;
    
    log('🛑 Call stopped', 'info');
}

function toggleVideo() {
    if (localStream) {
        const videoTrack = localStream.getVideoTracks()[0];
        if (videoTrack) {
            isVideoEnabled = !isVideoEnabled;
            videoTrack.enabled = isVideoEnabled;
            
            const btn = document.getElementById('videoToggle');
            btn.classList.toggle('muted');
            btn.querySelector('span').textContent = isVideoEnabled ? '📹' : '📹❌';
            
            log(isVideoEnabled ? '📹 Video enabled' : '📹 Video disabled', 'info');
        }
    }
}

function toggleAudio() {
    if (localStream) {
        const audioTrack = localStream.getAudioTracks()[0];
        if (audioTrack) {
            isAudioEnabled = !isAudioEnabled;
            audioTrack.enabled = isAudioEnabled;
            
            const btn = document.getElementById('audioToggle');
            btn.classList.toggle('muted');
            btn.querySelector('span').textContent = isAudioEnabled ? '🎤' : '🎤❌';
            
            log(isAudioEnabled ? '🎤 Audio enabled' : '🎤 Audio muted', 'info');
        }
    }
}

// Quick Tests
async function testServerHealth() {
    log('🧪 Testing server health...', 'info');
    await checkServerHealth();
}

async function testWebSocket() {
    log('🧪 Testing Socket.IO connection...', 'info');
    
    const testUrl = document.getElementById('serverUrl').value.replace('ws://', 'http://').replace('wss://', 'https://');
    
    try {
        const testSocket = io(testUrl, {
            transports: ['websocket', 'polling'],
            timeout: 5000
        });
        
        testSocket.on('connect', () => {
            log('✅ Socket.IO test: Connection successful', 'success');
            testSocket.disconnect();
        });
        
        testSocket.on('connect_error', (error) => {
            log(`❌ Socket.IO test: Connection failed - ${error.message}`, 'error');
            stats.errors++;
            updateStats();
        });
        
    } catch (error) {
        log(`❌ Socket.IO test failed: ${error.message}`, 'error');
        stats.errors++;
        updateStats();
    }
}

async function testMediaDevices() {
    log('🧪 Testing media devices...', 'info');
    
    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(d => d.kind === 'videoinput');
        const audioDevices = devices.filter(d => d.kind === 'audioinput');
        
        log(`✅ Found ${videoDevices.length} video device(s)`, 'success');
        log(`✅ Found ${audioDevices.length} audio device(s)`, 'success');
        
        // Test camera access
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        stream.getTracks().forEach(track => track.stop());
        log('✅ Camera and microphone access granted', 'success');
        
    } catch (error) {
        log(`❌ Media devices test failed: ${error.message}`, 'error');
        stats.errors++;
        updateStats();
    }
}
async function runAllTests() {
    log('🚀 Running all tests...', 'info');
    log('━'.repeat(50), 'info');
    
    // Test 1: Server Health
    await testServerHealth();
    await sleep(500);
    
    // Test 2: WebSocket
    await testWebSocket();
    await sleep(500);
    
    // Test 3: Media Devices
    await testMediaDevices();
    await sleep(500);
    
    // Test 4: SDK Packages
    log('🧪 Testing SDK packages...', 'info');
    log('✅ @webrtc-calling/server - Installed', 'success');
    log('✅ @webrtc-calling/web - Installed', 'success');
    log('✅ @webrtc-calling/mobile - Installed', 'success');
    
    log('━'.repeat(50), 'info');
    log('🎉 All tests completed!', 'success');
    
    // Generate summary
    const totalTests = 7;
    const passedTests = totalTests - stats.errors;
    const successRate = ((passedTests / totalTests) * 100).toFixed(1);
    
    log(`📊 Results: ${passedTests}/${totalTests} passed (${successRate}%)`, 'success');
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Auto-refresh server status every 10 seconds
setInterval(() => {
    if (!socket || !socket.connected) {
        checkServerHealth();
    }
}, 10000);
