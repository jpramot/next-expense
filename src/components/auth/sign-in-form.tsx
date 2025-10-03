"use client";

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
import { ROUTE } from "@/constant/route.constant";
import { signInWithCredentials } from "@/lib/actions/auth.action";
import { signInFormSchema } from "@/lib/schema/auth.schema";
import { SignInFormInput } from "@/types/auth.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function SignInForm() {
  const form = useForm<SignInFormInput>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: { email: "", password: "" },
  });

  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();

  const onSubmit: SubmitHandler<SignInFormInput> = (data) => {
    startTransition(async () => {
      try {
        const response = await signInWithCredentials(data);
        if (!response.success) {
          toast.error(response.message);
        }
      } catch (error) {
        if (isRedirectError(error)) {
          toast.success("Logged in successfully");
        } else {
          toast.error("Something went wrong");
        }
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter your email.." {...field} />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Password</FormLabel>
              <FormControl>
                <Input placeholder="Enter your password.." type="password" {...field} />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          Sign in
        </Button>
      </form>
    </Form>
  );
}
