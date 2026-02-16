let io;

export const init = (socketIoInstance) => {
    io = socketIoInstance;
};

export const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized!');
    }
    return io;
};

export const emitToUser = (userId, event, data) => {
    if (io) {
        io.to(userId.toString()).emit(event, data);
        console.log(`Emitting ${event} to user ${userId}`);
    }
};

export const emitToAll = (event, data) => {
    if (io) {
        io.emit(event, data);
    }
};
