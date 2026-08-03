import {
  findOrCreateChat,
  getMessagesByChatId,
} from "../../services/chat/chatService.js";

export const findChatController = async (req, res) => {
  try {
    const userId = req.user.id;
    const participants = [
      {
        person: userId,
        personModel: "User",
      },
      {
        person: process.env.ADMIN_ID,
        personModel: "Admin",
      },
    ];
    const chat = await findOrCreateChat(participants);
    if (chat.success) {
      res.status(chat.status).json({
        success: true,
        status: chat.status,
        message: chat.message,
        data: chat.data,
      });
    } else {
      res.status(chat.status).json({
        success: false,
        status: chat.status,
        message: chat.message,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      status: 500,
      message: "Internal server error",
    });
  }
};

export const getMessagesController = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.id;
    const result = await getMessagesByChatId(chatId, userId, "User");
    if (!result.success) {
      return res.status(result.status).json({
        success: false,
        status: result.status,
        message: result.message,
      });
    }
    return res.status(200).json({
      success: true,
      status: 200,
      message: result.message,
      data: result.data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: 500,
      message: "Internal server error",
    });
  }
};
