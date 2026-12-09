import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL, {
    autoConnect: false,
    withCredentials: true
});

export const connectSocket = () => {
    const token = localStorage.getItem("token");

    if (!token) {
        console.log("No authentication token found");
        return;
    }

    socket.auth = { token };
    socket.connect();
};

export const disconnectSocket = () => {
    socket.disconnect();
};

socket.on("connect", () => {
    console.log("Connected to server:", socket.id);
});

socket.on("connect_error", (error) => {
    console.log("Connection error:", error.message);
});

socket.on("disconnect", () => {
    console.log("Disconnected from server");
});

export default socket;