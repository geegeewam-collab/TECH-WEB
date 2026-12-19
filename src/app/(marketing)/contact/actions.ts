"use server";

import { createPublicClient } from "@/lib/supabase/server";

export type LeadState = { ok: boolean; error?: string };

const NEEDS = ["Website", "Web app / SaaS", "Mobile / PWA", "Payments (M-Pesa)", "Something else"];
const BUDGETS = ["Under KES 50k", "KES 50k – 150k", "KES 150k – 500k", "KES 500k+", "Not sure yet"];

function str(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

export async function submitLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  // Honeypot — real visitors never fill this hidden field.
  if (str(formData, "website", 200)) return { ok: true };

  const name = str(formData, "name", 120);
  const email = str(formData, "email", 200);
  const phone = str(formData, "phone", 40);
  const need = str(formData, "need", 60);
  const budget = str(formData, "budget", 60);
  const message = str(formData, "message", 4000);

  if (!name || !message) {
    return { ok: false, error: "Please add your name and a short message." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "That email doesn't look right." };
  }

  const supabase = createPublicClient();
  const { error } = await supabase.from("leads").insert({
    name,
    email,
    phone,
    need: NEEDS.includes(need) ? need : "",
    budget: BUDGETS.includes(budget) ? budget : "",
    message,
  });

  if (error) {
    console.error("lead insert failed", error.message);
    return {
      ok: false,
      error: "Something went wrong on our side. Please email or WhatsApp us instead.",
    };
  }
  return { ok: true };
}
