// Typed content layer.
// Each interface mirrors a future Supabase table 1:1 — in Phase 3 the admin
// writes these shapes to the database and the site reads them from there
// instead of the static objects in this folder. Components never change.

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteSettings {
  name: string;
  wordmark: string;
  tagline: string;
  nav: NavLink[];
  contact: {
    email: string;
    whatsapp: string; // full intl number, digits only (e.g. 2547...)
    location: string;
    responseTime: string;
    availability: string;
    socials: SocialLink[];
  };
}

export interface Pillar {
  name: string;
  outcome: string;
}

export interface Hero {
  kicker: string;
  headlineLines: string[];
  ctaLabel: string;
  ctaHref: string;
}

export type WorkStatus = "live" | "in-development" | "coming-soon";

export interface Project {
  slug: string;
  name: string;
  outcome: string; // outcome-led one-liner ("we solved / achieved")
  tags: string[];
  status: WorkStatus;
  liveUrl?: string;
  /** Product screens for the cinematic showcase, e.g. "/work/arverdor/1.webp".
   *  Empty → art-directed stand-in screens are shown instead. */
  screens?: string[];
  featured: boolean; // show on homepage
  order: number;
  draft?: boolean; // placeholder copy pending Grifo's final content
}

export interface Venture {
  slug: string;
  name: string;
  what: string;
  status: WorkStatus;
  url?: string;
  order: number;
  draft?: boolean;
}

export interface HomeContent {
  hero: Hero;
  whatWeDo: {
    sectionLine: string;
    pillars: Pillar[];
  };
  venturesTeaser: {
    headline: string;
    supportingLine: string;
  };
  studioTeaser: {
    body: string;
    linkLabel: string;
  };
  contactBand: {
    line: string;
    ctaLabel: string;
    ctaHref: string;
  };
}
