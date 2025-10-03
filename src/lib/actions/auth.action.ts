"use server";

import { ROUTE } from "@/constant/route.constant";
import { signIn, signOut } from "@/lib/auth/auth";
import { signUpFormSchema } from "@/lib/schema/auth.schema";
import * as authService from "@/lib/services/auth.service";
import { ActionResult } from "@/types/action-result.type";
import { CredentialsSignin } from "next-auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import z from "zod";

export const signUpWithCredentials = async (input: unknown): Promise<ActionResult> => {
  const { success, data, error } = signUpFormSchema.safeParse(input);

  if (!success) {
    return { success: false, message: "Validation Error", detail: z.flattenError(error) };
  }
  try {
    const res = await authService.signUpWithCredentials(data);
    if (res) {
      return { success: false, message: res.email, detail: { email: res.email } };
    } else {
      return { success: true, message: "User created successfully" };
    }
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }
};

export const signInWithCredentials = async (
  input: Record<string, unknown>
): Promise<ActionResult> => {
  try {
    await signIn("credentials", { ...input, redirectTo: ROUTE.TRANSACTION });
    return { success: true };
  } catch (error) {
    if (error instanceof CredentialsSignin) {
      return { success: false, message: "Invalid credentials" };
    }
    if (isRedirectError(error)) {
      throw error;
    }
    return { success: false, message: "Something went wrong" };
  }
};

export const signOutUser = async () => {
  await signOut({ redirectTo: ROUTE.HOME });
};
