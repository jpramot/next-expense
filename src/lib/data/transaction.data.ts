import { TRANSACTION_TYPE } from "@/constant/transaction.constant";
import { auth } from "@/lib/auth/auth";
import prisma from "@/lib/prisma";

export const fetchCategory = async () => {
  return await prisma.category.findMany({ orderBy: [{ sequence: "desc" }, { name: "asc" }] });
};

export const fetchCategoriesByType = async (
  type: (typeof TRANSACTION_TYPE)[keyof typeof TRANSACTION_TYPE]
) => {
  return await prisma.category.findMany({
    where: { type },
    orderBy: [{ sequence: "desc" }, { name: "asc" }],
  });
};

export const fetchTransaction = async () => {
  const session = await auth();
  if (!session || !session.user) throw new Error("Unauthorized");
  return await prisma.transaction.findMany({
    orderBy: { date: "desc" },
    where: { userId: session.user.id },
    include: { category: { select: { image: true, type: true } } },
  });
};

export const fetchTransactionById = async (id: string) => {
  const session = await auth();
  if (!session || !session.user) throw new Error("Unauthorized");
  console.log("finding.....");
  return await prisma.transaction.findUnique({
    where: { id, userId: session.user.id },
    include: { category: { select: { type: true, id: true } } },
  });
};
