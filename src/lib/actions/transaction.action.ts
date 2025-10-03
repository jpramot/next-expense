"use server";

import { auth } from "@/lib/auth/auth";
import {
  transactionFormSchema,
  transactionFormSchemaWithoutType,
} from "@/lib/schema/transaction.schema";
import { ActionResult } from "@/types/action-result.type";
import z from "zod";
import * as transactionService from "@/lib/services/transaction.service";
import { DatabaseBackupIcon } from "lucide-react";
import { revalidatePath } from "next/cache";
import { ROUTE } from "@/constant/route.constant";
import { fetchTransactionById } from "@/lib/data/transaction.data";

export const createTransaction = async (rawData: unknown): Promise<ActionResult> => {
  const { data, success, error } = transactionFormSchemaWithoutType.safeParse(rawData);
  if (!success)
    return { success: false, message: "Validation Error", detail: z.flattenError(error) };

  const session = await auth();
  if (!session || !session.user) return { success: false, message: "Unauthorized" };
  try {
    await transactionService.createTransaction(data, session.user.id);
    revalidatePath(ROUTE.TRANSACTION);
    return { success: true, message: "Transaction created successfully" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "Something went wrong" };
  }
};

export const deleteTransaction = async (id: string): Promise<void> => {
  const session = await auth();
  if (!session || !session.user) return;
  try {
    await transactionService.deleteTransaction(id, session.user.id);
    revalidatePath(ROUTE.TRANSACTION);
  } catch (error) {
    console.log(error);
  }
};

export const updateTransaction = async (id: string, rawData: unknown): Promise<ActionResult> => {
  const { data, success, error } = transactionFormSchemaWithoutType.safeParse(rawData);
  if (!success)
    return { success: false, message: "Validation Error", detail: z.flattenError(error) };

  const session = await auth();
  if (!session || !session.user) return { success: false, message: "Unauthorized" };
  try {
    const existsTransaction = await fetchTransactionById(id);
    if (!existsTransaction) return { success: false, message: "Transaction not found" };
    await transactionService.updateTransaction(id, data);
    revalidatePath(ROUTE.TRANSACTION);
    return { success: true, message: "Transaction created successfully" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "Something went wrong" };
  }
};
