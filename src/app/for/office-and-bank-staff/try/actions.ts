"use server";

import { redirect } from "next/navigation";
import { enterCode, journeyHome } from "@/lib/paths/journey";

export async function submitCode(form: FormData) {
  const ok = await enterCode(String(form.get("code") ?? "").slice(0, 40));
  redirect(ok ? journeyHome : `${journeyHome}?wrong=1`);
}
