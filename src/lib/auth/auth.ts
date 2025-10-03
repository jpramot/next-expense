import prisma from "@/lib/prisma";
import { signInFormSchema } from "@/lib/schema/auth.schema";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import "next-auth/jwt";
import { ROUTE } from "@/constant/route.constant";
import { redirect } from "next/navigation";

export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
    signIn: "/signin",
  },
  providers: [
    Credentials({
      async authorize(credentials) {
        const { data, success } = signInFormSchema.safeParse(credentials);
        if (!success) return null;

        const existsUser = await prisma.user.findUnique({ where: { email: data.email } });
        if (!existsUser || !existsUser.password) return null;

        const isMatch = await bcrypt.compare(data.password, existsUser.password);
        if (!isMatch) return null;
        return existsUser;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.firstName = (user as any).firstName;
        token.lastName = (user as any).lastName;
        token.id = user.id;
      }
      return token;
    },
    session({ token, session }) {
      session.user.firstName = token.firstName;
      session.user.lastName = token.lastName;
      session.user.id = token.id;
      return session;
    },
  },
});

export const getSession = async () => {
  const session = await auth();
  if (!session || !session.user) {
    signOut();
    redirect(ROUTE.HOME);
  }
  return session;
};
