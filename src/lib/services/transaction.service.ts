import prisma from "@/lib/prisma";
import { TransactionFormInputWithoutType } from "@/types/transaction.type";

const createTransaction = async (data: TransactionFormInputWithoutType, userId: string) => {
  await prisma.transaction.create({ data: { ...data, userId } });
};

const deleteTransaction = async (id: string, userId: string) => {
  const existsTransaction = await prisma.transaction.findUnique({ where: { id } });
  if (!existsTransaction) throw new Error("Transaction not found");
  await prisma.transaction.delete({ where: { id, userId } });
};

const updateTransaction = async (id: string, data: TransactionFormInputWithoutType) => {
  await prisma.transaction.update({ where: { id }, data });
};

export { createTransaction, deleteTransaction, updateTransaction };
