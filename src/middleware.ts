import { GUEST_ROUTE, PROTECTED_ROUTE, ROUTE } from "@/constant/route.constant";
import NextAuth from "next-auth";
import { NextResponse } from "next/server";

const { auth } = NextAuth({
  providers: [],
  callbacks: {
    authorized({ auth, request }) {
      const pathName = request.nextUrl.pathname;
      if (GUEST_ROUTE.some((route) => route.test(pathName)) && auth) {
        return NextResponse.redirect(new URL(ROUTE.TRANSACTION, request.nextUrl.origin));
      }
      if (PROTECTED_ROUTE.some((route) => route.test(pathName)) && !auth) {
        return false;
      }
      return true;
    },
  },
});

export const middleware = auth;

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
