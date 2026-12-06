"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function errorRedirect(message: string): never {
  redirect(`/portal/login?error=${encodeURIComponent(message)}`);
}

function noticeRedirect(message: string): never {
  redirect(`/portal/login?notice=${encodeURIComponent(message)}`);
}

export async function signInClient(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) errorRedirect("Enter your email and password.");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) errorRedirect("Invalid email or password.");

  redirect("/portal");
}

export async function signUpClient(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("fullName") ?? "").trim();

  if (!email || !password) errorRedirect("Enter your email and password.");
  if (password.length < 8) {
    errorRedirect("Password must be at least 8 characters.");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });

  if (error) errorRedirect(error.message);

  // If email confirmation is off in the Supabase dashboard, signUp
  // returns a session immediately and we can go straight in. If it's
  // on, there's no session yet — tell them to check their inbox.
  if (data.session) {
    redirect("/portal");
  }

  noticeRedirect("Check your email to confirm your account, then sign in.");
}

export async function signInWithMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) errorRedirect("Enter your email.");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://geegee.co.ke"}/portal`,
    },
  });

  if (error) errorRedirect(error.message);

  noticeRedirect("Check your email for a sign-in link.");
}

export async function signOutClient() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/portal/login");
}
