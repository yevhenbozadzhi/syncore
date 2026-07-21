import { z } from "zod";

export const createBeneficiarySchema = z.object({
  name: z.string().min(1),
  accountNumber: z.string().min(1),
  bankName: z.string().min(1),
});
