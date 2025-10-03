import { AUTH_METHOD, AUTH_PROVIDER } from "@/constant/auth.constant";
import prisma from "@/lib/prisma";
import { SignInFormInput, SignUpFormInput } from "@/types/auth.type";
import bcrypt from "bcrypt";
const signUpWithCredentials = async (data: SignUpFormInput): Promise<void | { email: string }> => {
  const existUser = await prisma.user.findUnique({ where: { email: data.email } });
  if (existUser) {
    return { email: "Email already exist" };
  }
  data.password = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({ data });
  await prisma.account.create({
    data: {
      userId: user.id,
      type: AUTH_METHOD.CREDENTIALS,
      provider: AUTH_PROVIDER.CREDENTIALS,
      providerAccountId: user.id,
    },
  });
};

export { signUpWithCredentials };
