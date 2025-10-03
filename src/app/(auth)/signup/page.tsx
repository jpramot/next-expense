import SignUpForm from "@/components/auth/sign-up-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTE } from "@/constant/route.constant";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign-up",
};

export default function SignUpPage() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Create new account</CardTitle>
        <CardDescription>Get start it for free</CardDescription>
      </CardHeader>
      <CardContent>
        <SignUpForm />
        <div className="text-center text-sm mt-4">
          have an account?{" "}
          <span className="mx-1 hover:underline underline-offset-4 text-primary font-medium">
            <Link href={ROUTE.SIGN_IN}>Sign in</Link>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
