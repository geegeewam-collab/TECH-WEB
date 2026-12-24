// Every Smart Sales price lives here. The website, the application and the
// staff page all calculate from this one file.
export const CARD_PRICE = 1000; // KSh, paid once
export const QUARTER_PRICE = 899; // KSh per agent, every 3 months
export const MIN_CARDS = 10;
export const MAX_CARDS = 1000;

export const PACKAGES = [
  {
    name: "Starter",
    from: 10,
    size: "10 to 19 agents",
    freeMonths: 1,
    extras: ["Set up your team with our guide", "Help on WhatsApp"],
    note: "",
  },
  {
    name: "Growth",
    from: 20,
    size: "20 to 49 agents",
    freeMonths: 3,
    extras: [
      "We set up your team for you",
      "Video training for your managers",
      "2 free replacement cards a year",
      "Help on WhatsApp",
    ],
    note: "",
  },
  {
    name: "Scale",
    from: 50,
    size: "50 agents or more",
    freeMonths: 6,
    extras: [
      "We set up your team for you",
      "Training at your office in Nairobi",
      "5 free replacement cards a year",
      "A monthly review of your results",
      "Help on WhatsApp",
    ],
    // Remove this line, and lower freeMonths, once 3 Scale companies have signed.
    note: "6 free months are for our first 3 Scale companies.",
  },
] as const;

export function clampCards(n: number) {
  return Math.min(MAX_CARDS, Math.max(MIN_CARDS, Math.round(n) || MIN_CARDS));
}

export function quote(wanted: number) {
  const cards = clampCards(wanted);
  const pack = [...PACKAGES].reverse().find((p) => cards >= p.from)!;
  const cardTotal = cards * CARD_PRICE;
  const quarterly = cards * QUARTER_PRICE;
  // The months of year one in which a quarterly bill is due.
  const billMonths: number[] = [];
  for (let m = pack.freeMonths + 1; m <= 12; m += 3) billMonths.push(m);
  return {
    cards,
    pack,
    cardTotal,
    deposit: cardTotal / 2,
    balance: cardTotal / 2,
    quarterly,
    billMonths,
    firstYear: cardTotal + quarterly * billMonths.length,
  };
}

export const ksh = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;
