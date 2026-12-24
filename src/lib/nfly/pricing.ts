// Every Smart Sales price lives here. The website, the application and the
// staff page all calculate from this one file.
export const CARD_PRICE = 1000; // KSh, paid once
export const QUARTER_PRICE = 899; // KSh per agent, every 3 months
export const MIN_CARDS = 10;
export const MAX_CARDS = 1000;

export const PACKAGES = [
  { name: "Starter", from: 10, size: "10 to 19 agents", freeMonths: 1, extras: ["Guided setup"], note: "" },
  { name: "Growth", from: 20, size: "20 to 49 agents", freeMonths: 3, extras: ["We set you up", "Video training"], note: "" },
  {
    name: "Scale",
    from: 50,
    size: "50+ agents",
    freeMonths: 6,
    extras: ["We set you up", "Office training in Nairobi"],
    // Remove this, and lower freeMonths, once 3 Scale companies have signed.
    note: "6 months for the first 3 companies",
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
  return {
    cards,
    pack,
    cardTotal,
    deposit: cardTotal / 2,
    balance: cardTotal / 2,
    quarterly,
  };
}

export const ksh = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;
