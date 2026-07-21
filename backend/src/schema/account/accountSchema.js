import { z } from "zod";
export const accountSchema = z.object({
  userId: z.string().min(1),
  accountNumber: z.string().min(1),
  type: z.enum(["savings", "checking"]),
  currency: z.enum([
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "CAD",
    "AUD",
    "CHF",
    "CNY",
    "INR",
    "BRL",
    "MXN",
    "PHP",
    "SGD",
    "HKD",
    "NZD",
  ]),
  balance: z.number().min(0),
  status: z.enum(["active", "frozen", "closed"]).default("active"),
});

export const createAccountSchema = accountSchema.pick({
  type: true,
  currency: true,
});
