import { Router } from "express";
import {
  createCardController,
  getCardController,
  updateCardController,
} from "../../controllers/card/cardController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

const router = Router();

router.post("/create-card", authMiddleware, createCardController);
router.get("/get-card", authMiddleware, getCardController);
router.patch("/update-card/:cardId", authMiddleware, updateCardController);

export default router;
