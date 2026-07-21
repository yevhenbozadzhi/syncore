import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import {
  getTransactionsController,
  getTransactionByIdController,
  createTransactionController,
} from "../../controllers/transactions/transactionsController.js";

const router = Router();

router.get("/getAll", authMiddleware, getTransactionsController);
router.get("/:id", authMiddleware, getTransactionByIdController);
router.post("/create", authMiddleware, createTransactionController);

export default router;
