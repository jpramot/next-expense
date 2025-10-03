import TransactionItemAction from "@/components/transaction/transaction-item-action";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { TRANSACTION_TYPE } from "@/constant/transaction.constant";
import { Prisma, TransactionType } from "@/generated/prisma";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type TransactionItemProps = {
  id: string;
  payee: string;
  amount: Prisma.Decimal;
  date: Date;
  category: {
    image: string | null;
    type: TransactionType;
  };
};

export default function TransactionItem({
  id,
  payee,
  amount,
  date,
  category: { image, type },
}: TransactionItemProps) {
  return (
    <div className="flex justify-between items-center border not-last:border-b-0 p-3">
      <div className="flex items-center gap-3">
        <Avatar className="size-12">
          <AvatarImage src={image as string} />
        </Avatar>
        <div className="leading-tight">
          <h2 className="font-bold">{payee}</h2>
          <span className="text-xs text-muted-foreground">{format(date, "d MMM yyyy")}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* <Badge>Expense</Badge> */}
        <span className={cn("w-30 text-right truncate")}>&#3647; {amount.toFixed(2)}</span>
        <TransactionItemAction id={id} />
      </div>
    </div>
  );
}
