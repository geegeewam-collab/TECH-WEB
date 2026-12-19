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
  supportingLine?: string;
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

// --- Dashboard / portal types ---------------------------------------------
// These mirror the client_projects, deliverables, invoices and profiles
// tables. Unlike the public content above, these are always read live from
// Supabase (scoped by RLS) — there's no static fallback for per-client data.

export type ClientProjectStatus = "in_progress" | "review" | "complete";
export type InvoiceStatus = "pending" | "paid" | "overdue";
export type ProfileRole = "client" | "admin";

export interface ClientProfile {
  id: string;
  fullName: string | null;
  companyName: string | null;
  phone: string | null;
  role: ProfileRole;
  email?: string;
  createdAt: string;
}

export interface ClientProjectRecord {
  id: string;
  clientId: string;
  name: string;
  description: string | null;
  status: ClientProjectStatus;
  createdAt: string;
}

export interface Deliverable {
  id: string;
  projectId: string;
  fileName: string;
  fileUrl: string;
  fileSize: number | null;
  uploadedAt: string;
}

export interface Invoice {
  id: string;
  clientId: string;
  projectId: string | null;
  amount: number;
  currency: string;
  description: string | null;
  status: InvoiceStatus;
  dueDate: string | null;
  createdAt: string;
}