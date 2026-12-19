import type { HomeContent } from "./types";

export const home: HomeContent = {
  hero: {
    kicker: "An independent technology company",
    headlineLines: ["We make", "what's next."],
    supportingLine:
      "Useful technology, thoughtful products and better ways to get things done.",
    ctaLabel: "Explore our products",
    ctaHref: "/work#products",
  },
  whatWeDo: {
    sectionLine: "Good ideas deserve to become real things.",
    pillars: [
      {
        name: "Make",
        outcome:
          "We build the software, platforms and digital products that help people and businesses do more.",
      },
      {
        name: "Shape",
        outcome:
          "We explore what is possible, find the useful idea, then shape it into something people can use.",
      },
    ],
  },
  venturesTeaser: {
    headline: "Ideas, made real.",
    supportingLine:
      "These are the products we are building, learning from and putting into the world.",
  },
  studioTeaser: {
    body: "We are GeeGee Co. — a Nairobi-based technology company. We make our own products and work with ambitious people to bring useful ideas to life.",
    linkLabel: "Get to know us",
  },
  contactBand: {
    line: "Got an idea? Let’s make it happen.",
    ctaLabel: "Start a conversation",
    ctaHref: "/contact",
  },
};
