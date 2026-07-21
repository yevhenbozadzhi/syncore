import {
  getAllNotificationsService,
  markAsReadNotificationService,
  createNotificationService,
} from "../../services/notifications/notificationsService.js";

export const getAllNotificationsController = async (req, res) => {
  try {
    const result = await getAllNotificationsService(req.user.id);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Notifications fetched successfully",
      notifications: result.notifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notifications",
      error: error.message,
    });
  }
};

export const updateNotificationController = async (req, res) => {
  try {
    const notificationId = req.params.id;
    const userId = req.user.id;
    const result = await markAsReadNotificationService(userId, notificationId);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Notification updated successfully",
      notification: result.notification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update notification",
      error: error.message,
    });
  }
};

export const createNotificationController = async (req, res) => {
  try {
    const { userId, type, title, message } = req.body;
    const result = await createNotificationService(
      userId,
      type,
      title,
      message,
    );
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Notification created successfully",
      notification: result.notification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create notification",
      error: error.message,
    });
  }
};
