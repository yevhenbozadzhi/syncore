import { z } from "zod";

export const signupSchema = z
  .object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(3),
    confirmPassword: z.string().min(3),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(3),
});

export const userSchema = z.object({
  _id: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(3),
  createdAt: z.date(),
  updatedAt: z.date(),
});
