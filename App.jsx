import React from 'react';
import { useWebRTC } from '@webrtc-calling/web';

function VideoCallApp() {
  const { startCall, localStream, remoteStreams } = useWebRTC({
    serverUrl: 'http://localhost:4009',
    userId: 'user-' + Date.now(),
    userName: 'John Doe'
  });

  return (
    <div>
      <button onClick={() => startCall({ type: 'video' })}>
        Start Call
      </button>
    </div>
  );
}

export default VideoCallApp;
