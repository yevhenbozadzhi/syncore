import { Router } from "express";
import {
  findChatController,
  getMessagesController,
} from "../../controllers/chat/chatController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

const router = Router();

router.post("/find", authMiddleware, findChatController);
router.get("/:chatId/messages", authMiddleware, getMessagesController);

export default router;
