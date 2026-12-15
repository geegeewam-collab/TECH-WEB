import type { HomeContent } from "./types";

export const home: HomeContent = {
  hero: {
    kicker: "",
    headlineLines: ["Built here.", "Built different."],
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
  whatWeDo: {
    sectionLine: "Make it work. Make it seen.",
    pillars: [
      {
        name: "Make",
        outcome:
          "Products, platforms, payments and systems — the engineering that actually solves the problem.",
      },
      {
        name: "Shape",
        outcome:
          "Brand, identity, design and direction — so the solution gets understood, trusted and remembered.",
      },
    ],
  },
  venturesTeaser: {
    headline: "Some things we keep.",
    supportingLine:
      "We don't only build for clients. A few products we back ourselves — and run.",
  },
  studioTeaser: {
    body: "We launch, run and stand behind everything we build.",
    linkLabel: "About Geegee Co",
  },
  contactBand: {
    line: "Let's build something.",
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
};
