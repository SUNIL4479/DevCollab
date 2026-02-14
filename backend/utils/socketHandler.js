// Socket.io event handlers and utilities

export const setupSocketHandlers = (io) => {
    // Store online users
    const onlineUsers = new Map();

    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        // Join team rooms
        socket.on('join:team', (teamId) => {
            socket.join(teamId);
            console.log(`Socket ${socket.id} joined team ${teamId}`);
        });

        // Leave team rooms
        socket.on('leave:team', (teamId) => {
            socket.leave(teamId);
            console.log(`Socket ${socket.id} left team ${teamId}`);
        });

        // User online status
        socket.on('user:online', ({ userId, teamId }) => {
            onlineUsers.set(socket.id, { userId, teamId });
            io.to(teamId).emit('user:status', { userId, status: 'online' });
        });

        // Typing indicator
        socket.on('typing:start', ({ userId, teamId, userName }) => {
            socket.to(teamId).emit('user:typing', { userId, userName, isTyping: true });
        });

        socket.on('typing:stop', ({ userId, teamId }) => {
            socket.to(teamId).emit('user:typing', { userId, isTyping: false });
        });

        // Disconnect
        socket.on('disconnect', () => {
            const userData = onlineUsers.get(socket.id);
            if (userData) {
                const { userId, teamId } = userData;
                io.to(teamId).emit('user:status', { userId, status: 'offline' });
                onlineUsers.delete(socket.id);
            }
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};

export const getOnlineUsers = (io, teamId) => {
    const room = io.sockets.adapter.rooms.get(teamId);
    return room ? Array.from(room) : [];
};
