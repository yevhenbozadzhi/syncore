import { z } from "zod";

export const createCardSchema = z.object({
  accountId: z.string().min(1),
  type: z.enum(["debit", "credit"]),
  dayLimit: z.number().min(1).default(1000),
  currency: z.enum(["USD", "EUR"]).default("USD"),
});
