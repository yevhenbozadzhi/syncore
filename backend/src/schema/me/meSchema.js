import { z } from "zod";

export const updateMeSchema = z
  .object({
    name: z.string().optional(),
    email: z.string().email().optional(),
  })
  .refine((data) => data.name !== undefined || data.email !== undefined, {
    message: "Provide name or email",
  });

export const updatePasswordSchema = z.object({
  password: z.string().min(1),
  newPassword: z.string().min(5).max(20),
});
