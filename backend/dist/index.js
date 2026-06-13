import dotenv from "dotenv";
dotenv.config();
import http from "http";
import { Server as SocketServer } from "socket.io";
import app from "./server/app.js";
import { connectDB } from "./v1/db/connection.js";
import { setupSocketIO } from "./v1/services/socket.js";
const port = Number(process.env.PORT || 4000);
const server = http.createServer(app);
// Initialize Socket.io
const io = new SocketServer(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"],
    },
});
setupSocketIO(io);
// Connect to MongoDB
connectDB()
    .then(() => {
    server.listen(port, () => {
        // eslint-disable-next-line no-console
        console.log(`AgriLink API listening on http://localhost:${port}`);
    });
})
    .catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});
