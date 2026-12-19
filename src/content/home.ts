import type { HomeContent } from "./types";

export const home: HomeContent = {
  hero: {
    kicker: "Independent technology company",
    headlineLines: ["We build", "what's next."],
    supportingLine:
      "Engineering, innovation and products that change how businesses operate.",
    ctaLabel: "Explore our products",
    ctaHref: "/work#products",
  },
  whatWeDo: {
    sectionLine: "Technology should move things forward.",
    pillars: [
      {
        name: "Engineering",
        outcome:
          "We turn complex problems into dependable software, platforms and connected systems.",
      },
      {
        name: "Applied innovation",
        outcome:
          "We bring emerging technology into practical use — making everyday business operations work better.",
      },
    ],
  },
  venturesTeaser: {
    headline: "Our products. Our bets.",
    supportingLine:
      "We create, develop and operate technology of our own — starting with ideas that solve real problems.",
  },
  studioTeaser: {
    body: "We build, launch and stand behind technology. GeeGee Co. is an independent technology company based in Nairobi, working across products, platforms and business systems.",
    linkLabel: "Inside GeeGee Co",
  },
  contactBand: {
    line: "Have a problem worth solving?",
    ctaLabel: "Start a conversation",
    ctaHref: "/contact",
  },
};
