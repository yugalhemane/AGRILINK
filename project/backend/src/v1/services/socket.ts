import { Server as SocketServer, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { User } from "../models/User.model.js";
import { Message } from "../models/Message.model.js";

interface AuthenticatedSocket extends Socket {
  userId?: string;
}

export function setupSocketIO(io: SocketServer) {
  // Authentication middleware for Socket.io
  io.use(async (socket: AuthenticatedSocket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.replace("Bearer ", "");
      
      if (!token) {
        return next(new Error("Authentication error"));
      }

      const secret = process.env.JWT_SECRET || "dev-secret";
      const decoded = jwt.verify(token, secret) as { sub: string };
      const user = await User.findById(decoded.sub);
      
      if (!user) {
        return next(new Error("User not found"));
      }

      socket.userId = user._id.toString();
      (socket as any).user = user;
      next();
    } catch (error) {
      next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket: AuthenticatedSocket) => {
    const userId = socket.userId;
    const user = (socket as any).user;
    if (!userId || !user) return;

    // Join user's personal room
    socket.join(`user:${userId}`);

    // Handle joining listing room for real-time updates
    socket.on("join:listing", (listingId: string) => {
      socket.join(`listing:${listingId}`);
    });

    // Handle leaving listing room
    socket.on("leave:listing", (listingId: string) => {
      socket.leave(`listing:${listingId}`);
    });

    // Handle sending messages
    socket.on("message:send", async (data: { receiverId: string; listingId?: string; message: string }) => {
      try {
        const newMessage = new Message({
          senderId: user._id,
          receiverId: data.receiverId,
          listingId: data.listingId,
          message: data.message,
          read: false,
        });

        await newMessage.save();
        await newMessage.populate("senderId", "name email");
        await newMessage.populate("receiverId", "name email");

        // Emit to receiver
        io.to(`user:${data.receiverId}`).emit("message:receive", newMessage);
        
        // Emit to sender for confirmation
        socket.emit("message:sent", newMessage);

        // If related to listing, notify listing room
        if (data.listingId) {
          io.to(`listing:${data.listingId}`).emit("message:new", newMessage);
        }
      } catch (error) {
        socket.emit("message:error", { error: "Failed to send message" });
      }
    });

    // Handle typing indicators
    socket.on("typing:start", (data: { receiverId: string; listingId?: string }) => {
      socket.to(`user:${data.receiverId}`).emit("typing:start", { userId });
    });

    socket.on("typing:stop", (data: { receiverId: string }) => {
      socket.to(`user:${data.receiverId}`).emit("typing:stop", { userId });
    });

    // Handle bid updates
    socket.on("bid:update", (data: { listingId: string; bid: any }) => {
      io.to(`listing:${data.listingId}`).emit("bid:new", data.bid);
    });

    socket.on("disconnect", () => {
      console.log(`User ${userId} disconnected`);
    });
  });

  console.log("Socket.io initialized");
}

