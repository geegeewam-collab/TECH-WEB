"use server";

import { createPublicClient } from "@/lib/supabase/server";
import { clampCards } from "@/lib/nfly/pricing";

export type Application = {
  company: string;
  person: string;
  phone: string;
  email: string;
  sells: string;
  cards: number;
};
export type ApplyState = {
  status: "idle" | "error" | "saved" | "send"; // send: we could not store it, so the visitor sends it to us
  message?: string;
  application?: Application;
};

const text = (f: FormData, key: string, max: number) =>
  String(f.get(key) ?? "").trim().slice(0, max);

export async function applyForCards(
  _: ApplyState,
  f: FormData,
): Promise<ApplyState> {
  const application: Application = {
    company: text(f, "company", 120),
    person: text(f, "person", 100),
    phone: text(f, "phone", 30),
    email: text(f, "email", 160),
    sells: text(f, "sells", 300),
    cards: clampCards(Number(f.get("cards"))),
  };
  const fail = (message: string): ApplyState => ({ status: "error", message });

  if (!application.company) return fail("Add your company name.");
  if (!application.person) return fail("Add your name.");
  const digits = application.phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15)
    return fail("Check your phone number.");
  if (!/^\S+@\S+\.\S+$/.test(application.email))
    return fail("Check your email address.");
  if (text(f, "website", 200)) return { status: "saved", application }; // a hidden field that only bots fill in

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
    return { status: "send", application };

  try {
    const { error } = await createPublicClient().rpc("apply_for_cards", {
      p_company: application.company,
      p_person: application.person,
      p_phone: application.phone,
      p_email: application.email,
      p_sells: application.sells,
      p_cards: application.cards,
    });
    if (error) throw error;
    return { status: "saved", application };
  } catch (e) {
    console.error("card application not saved:", e);
    return { status: "send", application };
  }
}
