import { createClient } from "@/lib/supabase/server";
import type {
  SiteSettings,
  HomeContent,
  Project,
  Venture,
} from "@/content/types";
import {
  updateSiteSettings,
  updateHomeHero,
  updateHomeWhatWeDo,
  updateHomeVenturesTeaser,
  updateHomeStudioTeaser,
  updateHomeContactBand,
  upsertProject,
  deleteProject,
  upsertVenture,
  deleteVenture,
} from "./actions";
import styles from "@/components/admin/AdminUI.module.css";

export const metadata = { title: "Site Content — Admin" };

type Row<T> = T & { id: string };

async function getRawContent() {
  const supabase = await createClient();
  const [{ data: settings }, { data: home }, { data: projects }, { data: ventures }] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("home_content").select("*").eq("id", 1).maybeSingle(),
      supabase.from("projects").select("*").order("display_order"),
      supabase.from("ventures").select("*").order("display_order"),
    ]);

  return {
    settings: settings as (SiteSettings & { contact: SiteSettings["contact"] }) | null,
    home: home as {
      hero: HomeContent["hero"];
      what_we_do: HomeContent["whatWeDo"];
      ventures_teaser: HomeContent["venturesTeaser"];
      studio_teaser: HomeContent["studioTeaser"];
      contact_band: HomeContent["contactBand"];
    } | null,
    projects: (projects ?? []) as Array<
      Row<Omit<Project, "liveUrl" | "order">> & {
        live_url: string | null;
        display_order: number;
      }
    >,
    ventures: (ventures ?? []) as Array<
      Row<Omit<Venture, "order">> & { display_order: number }
    >,
  };
}

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const { settings, home, projects, ventures } = await getRawContent();

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Site Content</h1>
        <p className={styles.pageSubtitle}>
          Edits here go live on geegee.co.ke within a minute.
        </p>
        {saved && (
          <p className={styles.sectionHint} style={{ marginTop: "0.5rem" }}>
            Saved.
          </p>
        )}
      </header>

      {/* Hero */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Hero</h2>
        </div>
        <div className={styles.card}>
          <form action={updateHomeHero}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="kicker">
                Kicker
              </label>
              <input
                className={styles.input}
                id="kicker"
                name="kicker"
                defaultValue={home?.hero?.kicker ?? ""}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="headlineLines">
                Headline (one line per row)
              </label>
              <textarea
                className={styles.textarea}
                id="headlineLines"
                name="headlineLines"
                defaultValue={(home?.hero?.headlineLines ?? []).join("\n")}
              />
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ctaLabel">
                  Button label
                </label>
                <input
                  className={styles.input}
                  id="ctaLabel"
                  name="ctaLabel"
                  defaultValue={home?.hero?.ctaLabel ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ctaHref">
                  Button link
                </label>
                <input
                  className={styles.input}
                  id="ctaHref"
                  name="ctaHref"
                  defaultValue={home?.hero?.ctaHref ?? ""}
                />
              </div>
            </div>
            <button className={styles.btn} type="submit">
              Save hero
            </button>
          </form>
        </div>
      </section>

      {/* What we do */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>What We Do</h2>
        </div>
        <div className={styles.card}>
          <form action={updateHomeWhatWeDo}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="sectionLine">
                Section line
              </label>
              <input
                className={styles.input}
                id="sectionLine"
                name="sectionLine"
                defaultValue={home?.what_we_do?.sectionLine ?? ""}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="pillars">
                Pillars — one per line, {"“Name | outcome”"}
              </label>
              <textarea
                className={styles.textarea}
                id="pillars"
                name="pillars"
                defaultValue={(home?.what_we_do?.pillars ?? [])
                  .map((p) => `${p.name} | ${p.outcome}`)
                  .join("\n")}
              />
            </div>
            <button className={styles.btn} type="submit">
              Save
            </button>
          </form>
        </div>
      </section>

      {/* Ventures teaser */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Ventures Teaser</h2>
        </div>
        <div className={styles.card}>
          <form action={updateHomeVenturesTeaser}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="ventHeadline">
                Headline
              </label>
              <input
                className={styles.input}
                id="ventHeadline"
                name="headline"
                defaultValue={home?.ventures_teaser?.headline ?? ""}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="supportingLine">
                Supporting line
              </label>
              <input
                className={styles.input}
                id="supportingLine"
                name="supportingLine"
                defaultValue={home?.ventures_teaser?.supportingLine ?? ""}
              />
            </div>
            <button className={styles.btn} type="submit">
              Save
            </button>
          </form>
        </div>
      </section>

      {/* Studio teaser */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Studio Teaser</h2>
        </div>
        <div className={styles.card}>
          <form action={updateHomeStudioTeaser}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="studioBody">
                Body
              </label>
              <textarea
                className={styles.textarea}
                id="studioBody"
                name="body"
                defaultValue={home?.studio_teaser?.body ?? ""}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="linkLabel">
                Link label
              </label>
              <input
                className={styles.input}
                id="linkLabel"
                name="linkLabel"
                defaultValue={home?.studio_teaser?.linkLabel ?? ""}
              />
            </div>
            <button className={styles.btn} type="submit">
              Save
            </button>
          </form>
        </div>
      </section>

      {/* Contact band */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Contact Band</h2>
        </div>
        <div className={styles.card}>
          <form action={updateHomeContactBand}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="cbLine">
                Line
              </label>
              <input
                className={styles.input}
                id="cbLine"
                name="line"
                defaultValue={home?.contact_band?.line ?? ""}
              />
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="cbCtaLabel">
                  Button label
                </label>
                <input
                  className={styles.input}
                  id="cbCtaLabel"
                  name="ctaLabel"
                  defaultValue={home?.contact_band?.ctaLabel ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="cbCtaHref">
                  Button link
                </label>
                <input
                  className={styles.input}
                  id="cbCtaHref"
                  name="ctaHref"
                  defaultValue={home?.contact_band?.ctaHref ?? ""}
                />
              </div>
            </div>
            <button className={styles.btn} type="submit">
              Save
            </button>
          </form>
        </div>
      </section>

      {/* Projects */}
      <section className={styles.section} id="projects">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Projects ({projects.length})</h2>
          <span className={styles.sectionHint}>
            Lower display order shows first. Draft hides from the live site.
          </span>
        </div>
        <div className={styles.cardList}>
          {projects.map((p) => (
            <ProjectForm key={p.id} project={p} />
          ))}
          <ProjectForm />
        </div>
      </section>

      {/* Ventures */}
      <section className={styles.section} id="ventures">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Ventures ({ventures.length})</h2>
        </div>
        <div className={styles.cardList}>
          {ventures.map((v) => (
            <VentureForm key={v.id} venture={v} />
          ))}
          <VentureForm />
        </div>
      </section>

      {/* Site settings / contact */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Site Settings &amp; Contact</h2>
        </div>
        <div className={styles.card}>
          <form action={updateSiteSettings}>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Site name
                </label>
                <input
                  className={styles.input}
                  id="name"
                  name="name"
                  defaultValue={settings?.name ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="wordmark">
                  Wordmark
                </label>
                <input
                  className={styles.input}
                  id="wordmark"
                  name="wordmark"
                  defaultValue={settings?.wordmark ?? ""}
                />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="tagline">
                Tagline
              </label>
              <input
                className={styles.input}
                id="tagline"
                name="tagline"
                defaultValue={settings?.tagline ?? ""}
              />
            </div>
            <hr className={styles.divider} />
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Contact email
                </label>
                <input
                  className={styles.input}
                  id="email"
                  name="email"
                  defaultValue={settings?.contact?.email ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="whatsapp">
                  WhatsApp number (intl, digits only)
                </label>
                <input
                  className={styles.input}
                  id="whatsapp"
                  name="whatsapp"
                  defaultValue={settings?.contact?.whatsapp ?? ""}
                />
              </div>
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="location">
                  Location
                </label>
                <input
                  className={styles.input}
                  id="location"
                  name="location"
                  defaultValue={settings?.contact?.location ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="responseTime">
                  Response time line
                </label>
                <input
                  className={styles.input}
                  id="responseTime"
                  name="responseTime"
                  defaultValue={settings?.contact?.responseTime ?? ""}
                />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="availability">
                Availability line
              </label>
              <input
                className={styles.input}
                id="availability"
                name="availability"
                defaultValue={settings?.contact?.availability ?? ""}
              />
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="linkedin">
                  LinkedIn URL
                </label>
                <input
                  className={styles.input}
                  id="linkedin"
                  name="linkedin"
                  defaultValue={
                    settings?.contact?.socials?.find(
                      (s) => s.label === "LinkedIn",
                    )?.href ?? ""
                  }
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="instagram">
                  Instagram URL
                </label>
                <input
                  className={styles.input}
                  id="instagram"
                  name="instagram"
                  defaultValue={
                    settings?.contact?.socials?.find(
                      (s) => s.label === "Instagram",
                    )?.href ?? ""
                  }
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="x">
                  X / Twitter URL
                </label>
                <input
                  className={styles.input}
                  id="x"
                  name="x"
                  defaultValue={
                    settings?.contact?.socials?.find((s) => s.label === "X")
                      ?.href ?? ""
                  }
                />
              </div>
            </div>
            <button className={styles.btn} type="submit">
              Save settings
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function ProjectForm({
  project,
}: {
  project?: Row<Omit<Project, "liveUrl" | "order">> & {
    live_url: string | null;
    display_order: number;
  };
}) {
  const isNew = !project;
  return (
    <div className={styles.card}>
      <form action={upsertProject}>
        {project && <input type="hidden" name="id" value={project.id} />}
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.label}>Slug</label>
            <input
              className={styles.input}
              name="slug"
              required
              defaultValue={project?.slug ?? ""}
              placeholder="arverdor-safaris"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Name</label>
            <input
              className={styles.input}
              name="name"
              required
              defaultValue={project?.name ?? ""}
            />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Outcome line</label>
          <textarea
            className={styles.textarea}
            name="outcome"
            defaultValue={project?.outcome ?? ""}
          />
        </div>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.label}>Tags (comma separated)</label>
            <input
              className={styles.input}
              name="tags"
              defaultValue={(project?.tags ?? []).join(", ")}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Status</label>
            <select
              className={styles.select}
              name="status"
              defaultValue={project?.status ?? "in-development"}
            >
              <option value="live">Live</option>
              <option value="in-development">In development</option>
              <option value="coming-soon">Coming soon</option>
            </select>
          </div>
        </div>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.label}>Live URL</label>
            <input
              className={styles.input}
              name="liveUrl"
              defaultValue={project?.live_url ?? ""}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Display order</label>
            <input
              className={styles.input}
              name="displayOrder"
              type="number"
              defaultValue={project?.display_order ?? 0}
            />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Screens (one path per line)</label>
          <textarea
            className={styles.textarea}
            name="screens"
            defaultValue={(project?.screens ?? []).join("\n")}
          />
        </div>
        <div className={styles.fieldRow}>
          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              name="featured"
              defaultChecked={project?.featured ?? false}
            />
            Featured on homepage
          </label>
          <label className={styles.checkboxRow}>
            <input
              type="checkbox"
              name="draft"
              defaultChecked={project?.draft ?? true}
            />
            Draft (hidden from site)
          </label>
        </div>
        <div className={styles.actionsRow}>
          <button className={styles.btn} type="submit">
            {isNew ? "Add project" : "Save project"}
          </button>
        </div>
      </form>
      {!isNew && (
        <form action={deleteProject} style={{ marginTop: "0.6rem" }}>
          <input type="hidden" name="id" value={project.id} />
          <button className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}>
            Delete
          </button>
        </form>
      )}
    </div>
  );
}

function VentureForm({
  venture,
}: {
  venture?: Row<Omit<Venture, "order">> & { display_order: number };
}) {
  const isNew = !venture;
  return (
    <div className={styles.card}>
      <form action={upsertVenture}>
        {venture && <input type="hidden" name="id" value={venture.id} />}
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.label}>Slug</label>
            <input
              className={styles.input}
              name="slug"
              required
              defaultValue={venture?.slug ?? ""}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Name</label>
            <input
              className={styles.input}
              name="name"
              required
              defaultValue={venture?.name ?? ""}
            />
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>What it is</label>
          <textarea
            className={styles.textarea}
            name="what"
            defaultValue={venture?.what ?? ""}
          />
        </div>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.label}>Status</label>
            <select
              className={styles.select}
              name="status"
              defaultValue={venture?.status ?? "in-development"}
            >
              <option value="live">Live</option>
              <option value="in-development">In development</option>
              <option value="coming-soon">Coming soon</option>
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>URL</label>
            <input
              className={styles.input}
              name="url"
              defaultValue={venture?.url ?? ""}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Display order</label>
            <input
              className={styles.input}
              name="displayOrder"
              type="number"
              defaultValue={venture?.display_order ?? 0}
            />
          </div>
        </div>
        <label className={styles.checkboxRow}>
          <input
            type="checkbox"
            name="draft"
            defaultChecked={venture?.draft ?? true}
          />
          Draft (hidden from site)
        </label>
        <div className={styles.actionsRow} style={{ marginTop: "0.75rem" }}>
          <button className={styles.btn} type="submit">
            {isNew ? "Add venture" : "Save venture"}
          </button>
        </div>
      </form>
      {!isNew && (
        <form action={deleteVenture} style={{ marginTop: "0.6rem" }}>
          <input type="hidden" name="id" value={venture.id} />
          <button className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}>
            Delete
          </button>
        </form>
      )}
    </div>
  );
}
