const express = require('express');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
    // console.log('User connected:', socket.id);

    socket.on('new-user-joined', (username) => {
        socket.username = username;
        console.log(`User joined: ${username}`);
        socket.broadcast.emit('user-joined', username);
    });

    socket.on('chat', (message) => {
    //    console.log(`Message sent: ,${message}`);

            // If the socket joined a room, emit to that room; otherwise broadcast to all other clients
        if (socket.roomId) {
            socket.to(socket.roomId).emit('chat', message);
        } else {
            console.log(`Message sent from ${message.username}: ${message.text}`);
            socket.broadcast.emit('chat', message);
        }
    });

    socket.on('exituser', (username) => {
        socket.broadcast.emit('update', `${username} left the chat`);
    });

    socket.on('disconnect', () => {
        // console.log(this.username, 'disconnected');
        if (socket.username) socket.broadcast.emit('update', `${socket.username} disconnected`);
    });
});

// Serve static frontend from `public/`
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});