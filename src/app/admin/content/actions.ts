"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { WorkStatus } from "@/content/types";

function str(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function lines(formData: FormData, key: string): string[] {
  return str(formData, key)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function tags(formData: FormData, key: string): string[] {
  return str(formData, key)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

// "Name | one-line outcome" per line → Pillar[]
function pillars(formData: FormData, key: string) {
  return lines(formData, key).map((line) => {
    const [name, ...rest] = line.split("|");
    return { name: (name ?? "").trim(), outcome: rest.join("|").trim() };
  });
}

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return supabase;
}

function revalidatePublicPages() {
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/work/[slug]", "page");
  revalidatePath("/ventures");
  revalidatePath("/contact");
}

// --- Site settings -----------------------------------------------------

export async function updateSiteSettings(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("site_settings")
    .update({
      name: str(formData, "name"),
      wordmark: str(formData, "wordmark"),
      tagline: str(formData, "tagline"),
      contact: {
        email: str(formData, "email"),
        whatsapp: str(formData, "whatsapp"),
        location: str(formData, "location"),
        responseTime: str(formData, "responseTime"),
        availability: str(formData, "availability"),
        socials: [
          { label: "LinkedIn", href: str(formData, "linkedin") },
          { label: "Instagram", href: str(formData, "instagram") },
          { label: "X", href: str(formData, "x") },
        ],
      },
    })
    .eq("id", 1);
  revalidatePublicPages();
  redirect("/admin/content?saved=settings");
}

// --- Home content --------------------------------------------------------

export async function updateHomeHero(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("home_content")
    .update({
      hero: {
        kicker: str(formData, "kicker"),
        headlineLines: lines(formData, "headlineLines"),
        ctaLabel: str(formData, "ctaLabel"),
        ctaHref: str(formData, "ctaHref"),
      },
    })
    .eq("id", 1);
  revalidatePublicPages();
  redirect("/admin/content?saved=hero");
}

export async function updateHomeWhatWeDo(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("home_content")
    .update({
      what_we_do: {
        sectionLine: str(formData, "sectionLine"),
        pillars: pillars(formData, "pillars"),
      },
    })
    .eq("id", 1);
  revalidatePublicPages();
  redirect("/admin/content?saved=whatwedo");
}

export async function updateHomeVenturesTeaser(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("home_content")
    .update({
      ventures_teaser: {
        headline: str(formData, "headline"),
        supportingLine: str(formData, "supportingLine"),
      },
    })
    .eq("id", 1);
  revalidatePublicPages();
  redirect("/admin/content?saved=venturesteaser");
}

export async function updateHomeStudioTeaser(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("home_content")
    .update({
      studio_teaser: {
        body: str(formData, "body"),
        linkLabel: str(formData, "linkLabel"),
      },
    })
    .eq("id", 1);
  revalidatePublicPages();
  redirect("/admin/content?saved=studioteaser");
}

export async function updateHomeContactBand(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("home_content")
    .update({
      contact_band: {
        line: str(formData, "line"),
        ctaLabel: str(formData, "ctaLabel"),
        ctaHref: str(formData, "ctaHref"),
      },
    })
    .eq("id", 1);
  revalidatePublicPages();
  redirect("/admin/content?saved=contactband");
}

// --- Projects --------------------------------------------------------

export async function upsertProject(formData: FormData) {
  const supabase = await adminClient();
  const id = str(formData, "id");

  const row = {
    slug: str(formData, "slug"),
    name: str(formData, "name"),
    outcome: str(formData, "outcome"),
    tags: tags(formData, "tags"),
    status: str(formData, "status") as WorkStatus,
    live_url: str(formData, "liveUrl"),
    screens: lines(formData, "screens"),
    featured: formData.get("featured") === "on",
    display_order: Number(str(formData, "displayOrder") || "0"),
    draft: formData.get("draft") === "on",
  };

  if (id) {
    await supabase.from("projects").update(row).eq("id", id);
  } else {
    await supabase.from("projects").insert(row);
  }
  revalidatePublicPages();
  redirect("/admin/content?saved=project#projects");
}

export async function deleteProject(formData: FormData) {
  const supabase = await adminClient();
  await supabase.from("projects").delete().eq("id", str(formData, "id"));
  revalidatePublicPages();
  redirect("/admin/content?saved=deleted#projects");
}

// --- Ventures --------------------------------------------------------

export async function upsertVenture(formData: FormData) {
  const supabase = await adminClient();
  const id = str(formData, "id");

  const row = {
    slug: str(formData, "slug"),
    name: str(formData, "name"),
    what: str(formData, "what"),
    status: str(formData, "status") as WorkStatus,
    url: str(formData, "url"),
    display_order: Number(str(formData, "displayOrder") || "0"),
    draft: formData.get("draft") === "on",
  };

  if (id) {
    await supabase.from("ventures").update(row).eq("id", id);
  } else {
    await supabase.from("ventures").insert(row);
  }
  revalidatePublicPages();
  redirect("/admin/content?saved=venture#ventures");
}

export async function deleteVenture(formData: FormData) {
  const supabase = await adminClient();
  await supabase.from("ventures").delete().eq("id", str(formData, "id"));
  revalidatePublicPages();
  redirect("/admin/content?saved=deleted#ventures");
}
