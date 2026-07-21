import Notification from "../../models/Notifications.js";
import { createNotificationSchema } from "../../schema/notifications/notificationsSchema.js";
export const getAllNotificationsService = async (userId) => {
  try {
    const notifications = await Notification.find({
      userId: userId,
    });
    if (notifications.length === 0) {
      return {
        success: true,
        message: "No notifications found",
        notifications: null,
      };
    }
    return {
      success: true,
      message: "Notifications fetched successfully",
      notifications: notifications,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch notifications",
      error: error.message,
    };
  }
};

export const markAsReadNotificationService = async (userId, notificationId) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, userId: userId },
      { isRead: true },
      { new: true },
    );
    if (!notification) {
      return {
        success: false,
        message: "Failed to mark notification as read",
      };
    }
    return {
      success: true,
      message: "Notification marked as read successfully",
      notification: notification,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to mark notification as read",
      error: error.message,
    };
  }
};

export const createNotificationService = async (
  userId,
  type,
  title,
  message,
) => {
  try {
    const validatedData = createNotificationSchema.parse({
      userId,
      type,
      title,
      message,
    });
    const existingNotification = await Notification.findOne({
      userId: validatedData.userId,
      title: validatedData.title,
      message: validatedData.message,
    });
    if (existingNotification) {
      return {
        success: false,
        message: "Notification already exists",
      };
    }
    const notification = await Notification.create(validatedData);
    return {
      success: true,
      message: "Notification created successfully",
      notification: notification,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to create notification",
      error: error.message,
    };
  }
};
