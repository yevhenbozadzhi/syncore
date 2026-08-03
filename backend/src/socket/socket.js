import { Server } from "socket.io";
import { handleJoin, handleSendMessage } from "./chat/socketChat.js";
let io;

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    socket.on("join", ({ personId, personModel }) => {
      handleJoin(socket, { personId, personModel });
    });
    socket.on("sendMessage", ({ chatId, text }) => {
      handleSendMessage(io, socket, { chatId, text });
    });
    console.log(`User connected: ${socket.id}`);
    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
  return io;
};

export const getIo = () => {
  if (!io) {
    throw new Error("Socket not initialized");
  }
  return io;
};
