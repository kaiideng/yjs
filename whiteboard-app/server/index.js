import { createServer } from 'http';
import { Server } from 'socket.io';
import { v4 as uuidv4 } from 'uuid';

// Create HTTP server
const httpServer = createServer();

// Create Socket.IO server
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Store active rooms and users
const rooms = new Map();

// Generate random color for user
const generateRandomColor = () => {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
    '#F8B739', '#52B788', '#FF85A1',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

// Handle socket connection
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle join room event
  socket.on('join-room', (roomId) => {
    // Leave any existing room
    if (socket.data.roomId) {
      socket.leave(socket.data.roomId);
      
      // Update room users
      const room = rooms.get(socket.data.roomId);
      if (room) {
        room.users = room.users.filter((user) => user.id !== socket.id);
        io.to(socket.data.roomId).emit('users-list', room.users);
        io.to(socket.data.roomId).emit('user-left', socket.id);
        
        // Delete room if empty
        if (room.users.length === 0) {
          rooms.delete(socket.data.roomId);
        }
      }
    }

    // Join new room
    socket.join(roomId);
    socket.data.roomId = roomId;

    // Create room if it doesn't exist
    if (!rooms.has(roomId)) {
      rooms.set(roomId, {
        id: roomId,
        users: [],
      });
    }

    // Add user to room
    const user = {
      id: socket.id,
      name: `User ${Math.floor(Math.random() * 1000)}`,
      color: generateRandomColor(),
    };

    const room = rooms.get(roomId);
    room.users.push(user);

    // Send user data to the client
    socket.emit('user-data', user);

    // Send users list to all clients in the room
    io.to(roomId).emit('users-list', room.users);

    // Notify other users that a new user joined
    socket.broadcast.to(roomId).emit('user-joined', user);

    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  // Handle disconnect event
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);

    // Remove user from room
    if (socket.data.roomId) {
      const room = rooms.get(socket.data.roomId);
      if (room) {
        room.users = room.users.filter((user) => user.id !== socket.id);
        io.to(socket.data.roomId).emit('users-list', room.users);
        io.to(socket.data.roomId).emit('user-left', socket.id);

        // Delete room if empty
        if (room.users.length === 0) {
          rooms.delete(socket.data.roomId);
        }
      }
    }
  });

  // Handle whiteboard changes
  socket.on('whiteboard-change', (data) => {
    if (socket.data.roomId) {
      // Broadcast the change to all other users in the room
      socket.broadcast.to(socket.data.roomId).emit('whiteboard-change', data);
    }
  });
});

// Start the server
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
