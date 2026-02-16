import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import driverRoutes from './routes/driverRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

import http from 'http';
import { Server } from 'socket.io';
import zoneRoutes from './routes/zoneRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';

import { init as initSocketService } from './services/socketService.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Initialize Socket Service
initSocketService(io);

const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Socket.io connection logic
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_user', (userId) => {
        socket.join(userId.toString());
        console.log(`User ${userId} joined their personal room`);
    });

    socket.on('update_location', (data) => {
        // data: { userId, lat, lng, zoneId }
        socket.to(data.zoneId).emit('location_updated', data);
        socket.broadcast.emit('global_location_update', data);
    });

    socket.on('join_zone', (zoneId) => {
        socket.join(zoneId);
        console.log(`Socket ${socket.id} joined zone ${zoneId}`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/driver', driverRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/zones', zoneRoutes);
app.use('/api/transactions', transactionRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('RouteX Backend is running with Socket.io');
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
