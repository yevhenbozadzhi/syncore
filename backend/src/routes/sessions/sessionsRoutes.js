import { Router } from "express";
import {
  revokeSessionController,
  validateSessionController,
} from "../../controllers/sessions/sessionsController.js";

const router = Router();

router.post("/logout", revokeSessionController);
router.post("/refresh", validateSessionController);

export default router;
