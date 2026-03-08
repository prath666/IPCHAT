const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');
const roomManager = require('./src/lib/roomManager');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`[Socket] A user connected: ${socket.id}`);

    // Create a new room
    socket.on('create-room', () => {
      const code = roomManager.createRoom(socket.id);
      socket.join(code);
      socket.emit('room-created', code);
      console.log(`[Socket] Room created: ${code} by ${socket.id}`);
    });

    // Join an existing room
    socket.on('join-room', (code) => {
      const result = roomManager.joinRoom(code, socket.id);
      
      if (result.success) {
        socket.join(code);
        const room = roomManager.getRoom(code);
        
        socket.emit('room-joined', { code });
        
        // Notify both participants that the room is full and active
        io.to(code).emit('room-active', {
          msg: 'Both participants are here',
          participants: room.participants
        });
        
        console.log(`[Socket] User ${socket.id} joined room: ${code}`);
      } else {
        socket.emit('room-error', result.message);
      }
    });

    // Handle incoming messages
    socket.on('send-message', ({ code, message, identity }) => {
      // In-memory relay only. DO NOT STORE!
      socket.to(code).emit('receive-message', {
        id: Math.random().toString(36).substr(2, 9),
        senderId: socket.id,
        identity,
        text: message.text,
        timestamp: Date.now() // send client timestamp to sync
      });
    });

    // Handle typing indicators
    socket.on('typing', ({ code, isTyping }) => {
      socket.to(code).emit('partner-typing', isTyping);
    });

    // Handle leave/destroy
    socket.on('leave-room', (code) => {
      destroyRoomAndNotify(code);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`[Socket] User disconnected: ${socket.id}`);
      const code = roomManager.getRoomBySocket(socket.id);
      if (code) {
        destroyRoomAndNotify(code);
      }
    });

    function destroyRoomAndNotify(code) {
      if (roomManager.getRoom(code)) {
        roomManager.destroyRoom(code);
        io.to(code).emit('room-destroyed');
        io.in(code).socketsLeave(code); // Kick everyone out
        console.log(`[Socket] Room destroyed: ${code}`);
      }
    }
  });

  server.once('error', (err) => {
    console.error(err);
    process.exit(1);
  });

  server.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
    console.log('Secret Chat Ephemeral Backend running.');
  });
});
