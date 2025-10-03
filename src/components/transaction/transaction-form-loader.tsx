import TransactionForm from "@/components/transaction/transaction-form";
import { TRANSACTION_TYPE } from "@/constant/transaction.constant";
import { Prisma, TransactionType } from "@/generated/prisma";
import { createTransaction, updateTransaction } from "@/lib/actions/transaction.action";
import { fetchCategoriesByType, fetchTransactionById } from "@/lib/data/transaction.data";
import { notFound } from "next/navigation";

type TransactionFormLoaderProps = {
  id?: string;
  mode: "create" | "edit" | "duplicate";
};

export default async function TransactionFormLoader({ id, mode }: TransactionFormLoaderProps) {
  const [incomes, expenses, transaction] = await Promise.all([
    fetchCategoriesByType(TRANSACTION_TYPE.INCOME),
    fetchCategoriesByType(TRANSACTION_TYPE.EXPENSE),
    id ? fetchTransactionById(id) : null,
  ]);
  if (id && !transaction) {
    console.log("dooo");
    console.log(transaction);
    notFound();
  }
  if (transaction) {
    if (mode === "duplicate") {
      return (
        <TransactionForm
          incomes={incomes}
          expenses={expenses}
          transaction={{ ...transaction, amount: transaction.amount.toFixed(2) }}
          mode={"duplicate"}
          action={createTransaction}
        />
      );
    }
    return (
      <TransactionForm
        incomes={incomes}
        expenses={expenses}
        transaction={{ ...transaction, amount: transaction.amount.toFixed(2) }}
        mode={"edit"}
        action={updateTransaction}
      />
    );
  }
  return (
    <TransactionForm
      incomes={incomes}
      expenses={expenses}
      mode={"create"}
      action={createTransaction}
    />
  );
}
