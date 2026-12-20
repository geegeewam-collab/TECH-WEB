"use server";

import { submitLead } from "@/lib/nfly/core";

export async function submitNflyLead(code: string, name: string, phone: string) {
  return submitLead(code, name.slice(0, 120), phone.slice(0, 40));
}
