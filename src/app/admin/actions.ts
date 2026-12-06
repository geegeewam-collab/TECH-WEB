"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signInAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect(`/admin/login?error=${encodeURIComponent("Enter your email and password.")}`);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    redirect(
      `/admin/login?error=${encodeURIComponent("Invalid email or password.")}`,
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .maybeSingle();

  console.error(
    "ADMIN_LOGIN_DEBUG",
    JSON.stringify({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
      userId: data.user.id,
      userEmail: data.user.email,
      profile,
      profileError,
    }),
  );

  if (profile?.role !== "admin") {
    await supabase.auth.signOut();
    redirect(
      `/admin/login?error=${encodeURIComponent("This account isn't an admin. Set role to 'admin' in the profiles table.")}`,
    );
  }

  redirect("/admin");
}

export async function signOutAdmin() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
