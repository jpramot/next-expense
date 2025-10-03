import TransactionFormLoader from "@/components/transaction/transaction-form-loader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchTransactionById } from "@/lib/data/transaction.data";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Create Transaction",
};

type DuplicateTransactionParams = {
  params: Promise<{ transactionId: string }>;
};

export default async function DuplicateTransaction({ params }: DuplicateTransactionParams) {
  const { transactionId } = await params;
  console.log(transactionId);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create transaction</CardTitle>
        <CardDescription>Fill out the form to create a new transaction</CardDescription>
      </CardHeader>
      <CardContent>
        <TransactionFormLoader id={transactionId} mode="duplicate" />
      </CardContent>
    </Card>
  );
}
