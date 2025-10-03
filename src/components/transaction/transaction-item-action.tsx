import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTE } from "@/constant/route.constant";
import { deleteTransaction } from "@/lib/actions/transaction.action";
import { EllipsisVertical } from "lucide-react";
import Link from "next/link";

type TransactionItemActionProps = {
  id: string;
};

export default function TransactionItemAction({ id }: TransactionItemActionProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="focus-visible:ring-0">
          <EllipsisVertical />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-20">
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href={ROUTE.TRANSACTION_DUPLICATE(id)}>Duplicate</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href={ROUTE.TRANSACTION_EDIT(id)}>Edit</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer w-full">
          <form action={deleteTransaction.bind(null, id)}>
            <button>Delete</button>
          </form>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
