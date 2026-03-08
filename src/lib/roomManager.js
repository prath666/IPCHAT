// src/lib/roomManager.js

// In-memory store for active rooms
// No database connection needed for ephemeral messaging
const rooms = new Map();
const socketToRoom = new Map();

// Generate a random 6-character uppercase alphanumeric code
function generateCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

const roomManager = {
    createRoom: (socketId) => {
        let code;
        do {
            code = generateCode();
        } while (rooms.has(code)); // Ensure uniqueness

        // Create room with 10 minute expiry countdown
        const expiryTimer = setTimeout(() => {
            deleteRoom(code);
        }, 10 * 60 * 1000);

        rooms.set(code, {
            participants: [socketId],
            created: Date.now(),
            timer: expiryTimer
        });

        socketToRoom.set(socketId, code);
        return code;
    },

    joinRoom: (code, socketId) => {
        code = code.toUpperCase();
        const room = rooms.get(code);

        if (!room) {
            return { success: false, message: 'Room not found or has expired.' };
        }

        if (room.participants.length >= 2) {
            return { success: false, message: 'Room is full (max 2 people).' };
        }

        // Add user to room
        room.participants.push(socketId);
        socketToRoom.set(socketId, code);

        // Clear expiry timer since the room is now active with 2 people
        clearTimeout(room.timer);

        return { success: true };
    },

    getRoom: (code) => {
        return rooms.get(code);
    },

    getRoomBySocket: (socketId) => {
        return socketToRoom.get(socketId);
    },

    destroyRoom: (code) => {
        deleteRoom(code);
    }
};

function deleteRoom(code) {
    const room = rooms.get(code);
    if (room) {
        clearTimeout(room.timer);

        // Clean up mapping
        room.participants.forEach(socketId => {
            socketToRoom.delete(socketId);
        });

        // Delete the room from memory forever
        rooms.delete(code);
        // console.log(`[Memory] Cleaned up room ${code}`);
    }
}

module.exports = roomManager;
