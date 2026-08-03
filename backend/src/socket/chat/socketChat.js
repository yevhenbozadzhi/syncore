import { Chat } from "../../models/Chat.js";
import { createMessage } from "../../services/chat/chatService.js";

export const handleJoin = (socket, { personId, personModel }) => {
  socket.data.user = {
    id: personId,
    model: personModel,
  };
  socket.join(`${personModel.toLowerCase()}_${personId}`);
  console.log(`User ${personId} joined ${personModel} chat room`);
};

export const handleSendMessage = async (io, socket, { chatId, text }) => {
  try {
    const sender = socket.data.user;
    if (!sender) {
      socket.emit("chatError", { message: "Unauthorized" });
      return;
    }
    const message = await createMessage(chatId, text, sender.id, sender.model);
    if (!message.success) {
      socket.emit("chatError", { message: message.message });
      return;
    }
    const chat = await Chat.findById(chatId);
    if (!chat) {
      socket.emit("chatError", { message: "Chat not found" });
      return;
    }

    for (const participant of chat.participants) {
      const room = `${participant.personModel.toLowerCase()}_${participant.person}`;
      io.to(room).emit("newMessage", message.data);
    }
    return {
      success: true,
      message: "Message sent",
    };
  } catch (error) {
    socket.emit("chatError", { message: error.message });
    return {
      success: false,
      message: "Error sending message",
    };
  }
};
