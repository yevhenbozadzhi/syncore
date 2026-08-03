import { Message } from "../../models/Message.js";
import { Chat } from "../../models/Chat.js";
export const findOrCreateChat = async (participants) => {
  try {
    const findChat = await Chat.findOne({
      $and: [
        {
          participants: {
            $elemMatch: {
              person: participants[0].person,
              personModel: participants[0].personModel,
            },
          },
        },
        {
          participants: {
            $elemMatch: {
              person: participants[1].person,
              personModel: participants[1].personModel,
            },
          },
        },
      ],
    });
    if (!findChat) {
      const newChat = await Chat.create({ participants });
      return {
        success: true,
        status: 201,
        message: "Chat created successfully",
        data: newChat,
      };
    }
    return {
      success: true,
      status: 200,
      message: "Chat found successfully",
      data: findChat,
    };
  } catch (error) {
    return {
      success: false,
      status: 500,
      message: "Error finding or creating chat",
      error: error.message,
    };
  }
};

export const createMessage = async (chatId, text, senderId, senderModel) => {
  try {
    const findChat = await Chat.findById(chatId);
    if (!findChat) {
      return {
        success: false,
        status: 404,
        message: "Chat not found",
      };
    }
    const participants = findChat.participants;
    const isParticipant = participants.some(
      (participant) =>
        String(participant.person) === String(senderId) &&
        participant.personModel === senderModel,
    );
    if (!isParticipant) {
      return {
        success: false,
        status: 403,
        message: "You are not a participant of this chat",
      };
    }
    const newMessage = await Message.create({
      content: text,
      sender: senderId,
      senderModel: senderModel,
      chat: chatId,
    });
    findChat.messages.push(newMessage._id);
    findChat.lastMessageAt = new Date();
    await findChat.save();
    return {
      success: true,
      status: 201,
      message: "Message created successfully",
      data: newMessage,
    };
  } catch (error) {
    return {
      success: false,
      status: 500,
      message: "Error creating message",
      error: error.message,
    };
  }
};

export const getChats = async (userId, model) => {
  try {
    const chats = await Chat.find({
      participants: { $elemMatch: { person: userId, personModel: model } },
    })
      .sort({ lastMessageAt: -1 })
      .populate("participants.person")
      .populate("messages");
    return {
      success: true,
      status: 200,
      message: "Chats fetched successfully",
      data: chats,
    };
  } catch (error) {
    return {
      success: false,
      status: 500,
      message: "Error fetching chats",
      error: error.message,
    };
  }
};

export const getMessagesByChatId = async (chatId, userId, userModel = "User") => {
  try {
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return {
        success: false,
        status: 404,
        message: "Chat not found",
      };
    }

    const isParticipant = chat.participants.some(
      (participant) =>
        String(participant.person) === String(userId) &&
        participant.personModel === userModel,
    );
    if (!isParticipant) {
      return {
        success: false,
        status: 403,
        message: "You are not a participant of this chat",
      };
    }

    const messages = await Message.find({ chat: chatId }).sort({
      createdAt: 1,
    });

    return {
      success: true,
      status: 200,
      message: "Messages fetched successfully",
      data: messages,
    };
  } catch (error) {
    return {
      success: false,
      status: 500,
      message: "Error fetching messages",
      error: error.message,
    };
  }
};
