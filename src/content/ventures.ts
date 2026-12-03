import type { Venture } from "./types";

// Roster is Grifo's final pick — SESSH is intentionally out for now.
// Placeholders below; `draft: true` until confirmed.
export const ventures: Venture[] = [
  {
    slug: "nfly",
    name: "NFLY",
    what: "Tap or scan to pay — M-Pesa on the everyday places money changes hands.",
    status: "in-development",
    url: "",
    order: 1,
    draft: true,
  },
  {
    slug: "itinerary-builder",
    name: "Itinerary Builder",
    what: "Knowledge-based trip planning that thinks like a guide.",
    status: "in-development",
    url: "",
    order: 2,
    draft: true,
  },
];

export const orderedVentures = [...ventures].sort((a, b) => a.order - b.order);
