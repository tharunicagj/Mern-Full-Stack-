import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        // Get token from frontend Socket.IO auth
        const token = socket.handshake.auth?.token;

        // Check token
        if (!token) {
            return next(new Error("Authentication required"));
        }

        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store authenticated user
        socket.user = decoded;

        next();

    } catch (error) {
        next(new Error("Invalid or Expired token"));
    }
};

export default socketAuth;