import { Server as Index } from "socket.io";
import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';

// App setup
const app = express();
const server = app.listen(process.env.SERVER_PORT, function(){
    console.log(`Server listening on port ${process.env.SERVER_PORT}`);
});

// Static files
app.use(express.static('public'));

const io = new Index(server, {
    cors: {
        // origin: `${process.env.CLIENT_HOST}:${process.env.CLIENT_PORT}`,
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('User connected');

    socket.on('chat-message', (msg) => {
        console.log('message: ' + msg);
        // Broadcast the message to all connected clients
        io.emit('chat-message', msg);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

