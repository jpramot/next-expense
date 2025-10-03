import SignInForm from "@/components/auth/sign-in-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTE } from "@/constant/route.constant";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign-in",
};

export default function SignInPage() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Sign in to your account</CardTitle>
        <CardDescription>Enter your credential to access your content</CardDescription>
      </CardHeader>
      <CardContent>
        <SignInForm />
        <div className="text-center text-sm mt-4">
          Don&apos;t have an account?{" "}
          <span className="mx-1 hover:underline underline-offset-4 text-primary font-medium">
            <Link href={ROUTE.SIGN_UP}>Sign up</Link>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
