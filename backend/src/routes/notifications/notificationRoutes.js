import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import {
  getAllNotificationsController,
  updateNotificationController,
} from "../../controllers/notifications/notificationsController.js";

const router = Router();

router.get("/get-notifications", authMiddleware, getAllNotificationsController);
router.patch(
  "/update-notification/:id",
  authMiddleware,
  updateNotificationController,
);
export default router;
