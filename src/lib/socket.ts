import { io } from 'socket.io-client';

// Use the current host relative path for connection in production and dev
export const socket = io({
  autoConnect: false, // We'll connect manually when we need it
});

export const connectSocket = () => {
    if (!socket.connected) {
        socket.connect();
    }
}
export const disconnectSocket = () => {
    if (socket.connected) {
        socket.disconnect();
    }
}
