import { z } from "zod";
export const createNotificationSchema = z.object({
  type: z.enum(["info", "warning", "error", "success"]).default("info"),
  title: z.string().min(1),
  message: z.string().min(1),
  userId: z.string().min(1),
  notificationId: z.string().min(1).optional(),
});
