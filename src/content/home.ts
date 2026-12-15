import type { HomeContent } from "./types";

export const home: HomeContent = {
  hero: {
    kicker: "",
    headlineLines: ["Built here.", "Built different."],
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
      "Geegee Co is a Nairobi company that builds products, for clients and for the world. We design and build digital products for clients across payments, tourism and the creative world. We also launch and run products of our own, open to anyone, so we know what it takes to make one work long after it ships.",
    linkLabel: "About Geegee Co",
  },
  contactBand: {
    line: "Let's build something.",
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
};
