import { z } from "zod";

export const createSessionSchema = z.object({
  userId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user ID"),
  refreshToken: z
    .string()
    .min(20, "Refresh token must be at least 20 characters"),
  deviceInfo: z.string().min(1, "Device info is required"),
  ipAddress: z.union([z.ipv4(), z.ipv6()]),
});
