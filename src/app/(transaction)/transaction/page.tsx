import TransactionList from "@/components/transaction/transaction-list";
import { ROUTE } from "@/constant/route.constant";
import { auth } from "@/lib/auth/auth";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Transactions List",
};

export default function TransactionPage() {
  return (
    <div className="flex flex-col gap-4">
      <TransactionList />
    </div>
  );
}
