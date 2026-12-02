import type { HomeContent } from "./types";

export const home: HomeContent = {
  hero: {
    kicker: "Built different. Built here.",
    headlineLines: [
      "We solve problems.",
      "We ship products.",
      "We own a few ourselves.",
    ],
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
  whatWeDo: {
    sectionLine: "We solve problems — and shape how they're seen.",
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
      "We don't only build for clients. A few ideas we back ourselves — and run.",
  },
  studioTeaser: {
    body:
      "Geegee Co is a small Nairobi studio with an owner's mindset. We build digital products for clients across payments, tourism and the creative world — and we build and run a few of our own. We care about the result more than the deliverable, and it shows in the work.",
    linkLabel: "Inside the studio",
  },
  contactBand: {
    line: "Let's build something.",
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
};
