import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/server";
import type {
  SiteSettings,
  HomeContent,
  Project,
  Venture,
} from "@/content/types";
import { site as staticSite } from "@/content/site";
import { home as staticHome } from "@/content/home";
import { allProjects as staticProjects } from "@/content/work";
import { orderedVentures as staticVentures } from "@/content/ventures";

/**
 * Data access layer — every function tries Supabase first and falls
 * back to the static src/content/*.ts data if Supabase isn't
 * configured yet, the table is empty, or the request fails for any
 * reason. The site must never break because of this layer: a bad
 * Supabase response is swallowed and logged, never thrown.
 *
 * Once the admin dashboard is live and content has been edited there,
 * Supabase becomes the source of truth. Until then, these functions
 * quietly return the same static data the site has always shipped.
 */

function supabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export const getSiteSettings = cache(async function getSiteSettings(): Promise<SiteSettings> {
  if (!supabaseConfigured()) return staticSite;

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("name, wordmark, tagline, nav, contact")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return staticSite;

    return {
      name: data.name,
      wordmark: data.wordmark,
      tagline: data.tagline,
      // Nav isn't editable in admin, so always use the code version.
      nav: staticSite.nav,
      contact: data.contact,
    };
  } catch (err) {
    console.error("getSiteSettings fell back to static data:", err);
    return staticSite;
  }
});

export const getHomeContent = cache(async function getHomeContent(): Promise<HomeContent> {
  if (!supabaseConfigured()) return staticHome;

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("home_content")
      .select("hero, what_we_do, ventures_teaser, studio_teaser, contact_band")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return staticHome;

    return {
      hero: data.hero,
      whatWeDo: data.what_we_do,
      venturesTeaser: data.ventures_teaser,
      studioTeaser: data.studio_teaser,
      contactBand: data.contact_band,
    };
  } catch (err) {
    console.error("getHomeContent fell back to static data:", err);
    return staticHome;
  }
});

type ProjectRow = {
  slug: string;
  name: string;
  outcome: string;
  tags: string[];
  status: Project["status"];
  live_url: string | null;
  screens: string[];
  featured: boolean;
  display_order: number;
  draft: boolean;
};

function mapProjectRow(row: ProjectRow): Project {
  return {
    slug: row.slug,
    name: row.name,
    outcome: row.outcome,
    tags: row.tags,
    status: row.status,
    liveUrl: row.live_url ?? "",
    screens: row.screens,
    featured: row.featured,
    order: row.display_order,
    draft: row.draft,
  };
}

export const getAllProjects = cache(async function getAllProjects(): Promise<Project[]> {
  if (!supabaseConfigured()) return staticProjects;

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("projects")
      .select(
        "slug, name, outcome, tags, status, live_url, screens, featured, display_order, draft",
      )
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return staticProjects;

    return data.map(mapProjectRow);
  } catch (err) {
    console.error("getAllProjects fell back to static data:", err);
    return staticProjects;
  }
});

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getAllProjects();
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  const projects = await getAllProjects();
  return projects.find((p) => p.slug === slug);
}

type VentureRow = {
  slug: string;
  name: string;
  what: string;
  status: Venture["status"];
  url: string | null;
  display_order: number;
  draft: boolean;
};

function mapVentureRow(row: VentureRow): Venture {
  return {
    slug: row.slug,
    name: row.name,
    what: row.what,
    status: row.status,
    url: row.url ?? "",
    order: row.display_order,
    draft: row.draft,
  };
}

export const getVentures = cache(async function getVentures(): Promise<Venture[]> {
  if (!supabaseConfigured()) return staticVentures;

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("ventures")
      .select("slug, name, what, status, url, display_order, draft")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return staticVentures;

    return data.map(mapVentureRow);
  } catch (err) {
    console.error("getVentures fell back to static data:", err);
    return staticVentures;
  }
});
