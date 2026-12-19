import type { Venture } from "./types";

// Roster is Grifo's final pick — SESSH is intentionally out for now.
// Placeholders below; `draft: true` until confirmed.
export const ventures: Venture[] = [
  {
    slug: "nfly",
    name: "NFLY",
    what: "Make everyday interactions simpler with a tap — from sharing details to connecting services.",
    status: "in-development",
    url: "",
    order: 1,
    draft: true,
  },
  {
    slug: "itinerary-builder",
    name: "Itinerary Builder",
    what: "Turn trusted travel knowledge into thoughtful trip plans, with people always in control.",
    status: "in-development",
    url: "",
    order: 2,
    draft: true,
  },
];

export const orderedVentures = [...ventures].sort((a, b) => a.order - b.order);
