import ThemeToggle from "@/components/layout/theme-toggle";
import UserMenu from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/config/env.config";
import { LOGO_PATH } from "@/constant/public_path.constant";
import { ROUTE } from "@/constant/route.constant";
import { auth } from "@/lib/auth/auth";
import { fredoka } from "@/styles/font";
import { ClipboardList, Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default async function Header() {
  const session = await auth();

  return (
    <header className="px-4 py-2 sticky border-b flex justify-between items-center">
      <Link href={ROUTE.HOME}>
        <div className="flex gap-2 items-center">
          <Image src={LOGO_PATH} alt={`${APP_NAME} logo`} width={40} height={40} />
          <h3 className={`${fredoka.className} text-primary text-2xl font-bold`}>{APP_NAME}</h3>
        </div>
      </Link>

      <div className="flex items-center gap-2">
        {session?.user && (
          <>
            <Button variant="ghost" asChild>
              <Link href={ROUTE.TRANSACTION}>
                <ClipboardList />
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href={ROUTE.TRANSACTION_CREATE}>
                <Plus />
              </Link>
            </Button>
          </>
        )}

        {/* <SearchButton /> */}
        {/* <ThemeToggle /> */}
        <ThemeToggle />
        {/* <UserMenu /> */}
        <UserMenu />
      </div>
    </header>
  );
}
