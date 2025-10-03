import { TRANSACTION_TYPE } from "@/constant/transaction.constant";
import z from "zod";

export const transactionFormSchema = z.object({
  type: z.enum([TRANSACTION_TYPE.EXPENSE, TRANSACTION_TYPE.INCOME]),
  payee: z.string().min(1),
  amount: z
    .string()
    .regex(/^[0-9]+(\.[0-9]{1,2})?$/)
    .refine((value) => Number(value) > 0, {
      message: "Amount must be greater than 0",
    }),
  categoryId: z.uuid(),
  date: z.date(),
});

export const transactionFormSchemaWithoutType = transactionFormSchema.transform((value) => {
  const { type, ...rest } = value;
  return rest;
});
