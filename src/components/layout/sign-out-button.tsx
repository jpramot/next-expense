"use client";

import { signOutUser } from "@/lib/actions/auth.action";
import { LogOutIcon } from "lucide-react";

export default function SignOutButton() {
  return (
    <button className="flex items-center gap-2 w-full" onClick={signOutUser}>
      <LogOutIcon />
      <span>Sign out</span>
    </button>
  );
}
