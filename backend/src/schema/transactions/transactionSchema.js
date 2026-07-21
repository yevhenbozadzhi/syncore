import { z } from "zod";

export const createTransactionSchema = z.object({
  userId: z.string(),
  type: z.enum(["deposit", "withdraw", "transfer", "payment", "fee"]),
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
    "THB",
    "TRY",
    "ZAR",
  ]),
  amount: z.number().positive(),
  fromAccountId: z.string(),
  toAccountId: z.string(),
  description: z.string().optional(),
});
