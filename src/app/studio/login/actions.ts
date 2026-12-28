"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { authenticate, createSession, destroySession, ipAllowed } from "@/studio/lib/auth";

export async function loginAction(_prev: string | null, formData: FormData): Promise<string | null> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return "Введите email и пароль.";

  if (email.length > 254 || password.length > 256) return "Неверный email или пароль.";

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (!ipAllowed(ip)) return "Слишком много попыток. Попробуйте через 15 минут.";

  const session = await authenticate(email, password);
  if (session === "locked") return "Слишком много неверных попыток. Аккаунт заблокирован на 10 минут.";
  if (!session) return "Неверный email или пароль.";

  await createSession(session);
  redirect("/studio");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/studio/login");
}
