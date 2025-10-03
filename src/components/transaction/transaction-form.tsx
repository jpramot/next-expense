"use client";

import DatePicker from "@/components/shared/date-picker";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TRANSACTION_TYPE } from "@/constant/transaction.constant";
import { Category, Prisma, TransactionType } from "@/generated/prisma";
import { createTransaction } from "@/lib/actions/transaction.action";
import { transactionFormSchema } from "@/lib/schema/transaction.schema";
import { ActionResult } from "@/types/action-result.type";
import { TransactionFormInput } from "@/types/transaction.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { fi, tr } from "date-fns/locale";
import { useEffect, useTransition } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

type Transaction = {
  id: string;
  amount: string;
  payee: string;
  date: Date;
  category: {
    id: string;
    type: TransactionType;
  };
};

type EditMode = {
  mode: "edit";
  action: (id: string, data: unknown) => Promise<ActionResult>;
  transaction: Transaction;
};
type CreateMode = { mode: "create"; action: (data: unknown) => Promise<ActionResult> };
type DuplicateMode = {
  mode: "duplicate";
  action: (data: unknown) => Promise<ActionResult>;
  transaction: Transaction;
};

type TransactionFormProps = {
  incomes: Category[];
  expenses: Category[];
} & (EditMode | CreateMode | DuplicateMode);

export default function TransactionForm(props: TransactionFormProps) {
  const { incomes, expenses, mode, action } = props;
  let transaction: Transaction | undefined;
  if (props.mode === "edit" || props.mode === "duplicate") {
    transaction = props.transaction;
  }
  const form = useForm<TransactionFormInput>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      type: transaction?.category.type ?? TRANSACTION_TYPE.EXPENSE,
      payee: transaction?.payee ?? "",
      amount: transaction?.amount ?? "",
      categoryId: transaction?.category.id ?? expenses[0].id,
      date: transaction?.date ?? new Date(),
    },
  });
  const [isPending, startTransition] = useTransition();

  const onSubmit: SubmitHandler<TransactionFormInput> = (data) => {
    startTransition(async () => {
      try {
        const reaponse = mode === "edit" ? await action(transaction!.id, data) : await action(data);
        if (!reaponse.success) {
          toast.error(reaponse.message);
          return;
        }
        toast.success("Transaction created successfully");
      } catch {
        toast.error("Something went wrong");
      }
    });
  };

  const selectedType = form.watch("type");

  const categories = selectedType === TRANSACTION_TYPE.EXPENSE ? expenses : incomes;

  useEffect(() => {
    if (selectedType === TRANSACTION_TYPE.INCOME) {
      form.setValue(
        "categoryId",
        transaction?.category.type === TRANSACTION_TYPE.INCOME
          ? transaction.category.id
          : incomes[0].id
      );
      return;
    } else {
      form.setValue(
        "categoryId",
        transaction?.category.type === TRANSACTION_TYPE.EXPENSE
          ? transaction.category.id
          : expenses[0].id
      );
    }
  }, [selectedType]);

  return (
    <Form {...form}>
      <form className="grid grid-cols-2 gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel className="text-xs">Transaction Type</FormLabel>
              <FormControl>
                <RadioGroup onValueChange={field.onChange} className="flex gap-0">
                  <FormItem>
                    <FormControl>
                      <RadioGroupItem value={TRANSACTION_TYPE.EXPENSE} className="hidden" />
                    </FormControl>
                    <FormLabel>
                      <Button
                        asChild
                        className="w-24 rounded-r-none border-r-0 cursor-pointer"
                        variant={field.value === TRANSACTION_TYPE.EXPENSE ? "default" : "outline"}
                      >
                        <span>Expense</span>
                      </Button>
                    </FormLabel>
                  </FormItem>
                  <FormItem>
                    <FormControl>
                      <RadioGroupItem value={TRANSACTION_TYPE.INCOME} className="hidden" />
                    </FormControl>
                    <FormLabel>
                      <Button
                        asChild
                        className="w-24 rounded-l-none cursor-pointer"
                        variant={field.value === TRANSACTION_TYPE.INCOME ? "default" : "outline"}
                      >
                        <span>Income</span>
                      </Button>
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="payee"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Payee</FormLabel>
              <FormControl>
                <Input placeholder="Enter a payee" {...field} />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Transaction Date</FormLabel>
              <DatePicker field={field} placeholder="Pick a transaction date" />
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Category</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Amount</FormLabel>
              <FormControl>
                <Input placeholder="Enter an amount" {...field} />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <div className="col-span-2 flex gap-6">
          <Button className="w-30" disabled={isPending}>
            {mode === "create" ? "Create" : "Update"}
          </Button>
          <Button variant="outline" className="w-30" asChild>
            {/* <Link>Cancel</Link> */}
          </Button>
        </div>
      </form>
    </Form>
  );
}
