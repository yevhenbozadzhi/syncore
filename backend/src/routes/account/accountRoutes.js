import { Router } from "express";
import {
  createAccountController,
  getAccountController,
  getAllAccountsController,
} from "../../controllers/account/accountController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
const router = Router();

router.post("/create", authMiddleware, createAccountController);
router.get("/get/:id", authMiddleware, getAccountController);
router.get("/getAll", authMiddleware, getAllAccountsController);
export default router;
