import { Router } from "express";
import {
  meController,
  updateMeController,
  updatePasswordController,
} from "../../controllers/me/meController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
const router = Router();

router.get("/", authMiddleware, meController);
router.put("/", authMiddleware, updateMeController);
router.put("/password", authMiddleware, updatePasswordController);

export default router;
