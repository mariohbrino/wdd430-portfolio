import { auth } from "@/auth";
import Link from "next/link";
import { connection } from "next/server";
import { LogoutButton } from "./auth/logout-bottom";

export const AuthControls = async () => {
  await connection();
  const session = await auth();

  return session?.user ? <LogoutButton /> : <Link href="/login">Login</Link>;
};
