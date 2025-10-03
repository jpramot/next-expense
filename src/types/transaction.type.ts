import {
  transactionFormSchema,
  transactionFormSchemaWithoutType,
} from "@/lib/schema/transaction.schema";
import z from "zod";

export type TransactionFormInput = z.infer<typeof transactionFormSchema>;

export type TransactionFormInputWithoutType = z.infer<typeof transactionFormSchemaWithoutType>;
