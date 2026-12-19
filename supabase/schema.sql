-- ════════════════════════════════════════════════════════════════
-- Geegee Co — Supabase schema
-- Paste this whole file into Supabase → SQL Editor → Run.
-- Safe to re-run: every statement is idempotent (IF NOT EXISTS /
-- OR REPLACE / DROP POLICY IF EXISTS before CREATE).
-- ════════════════════════════════════════════════════════════════

-- ──────────────────────────────────────────────────────────────
-- SITE CONTENT (public read, admin write)
-- Mirrors src/content/types.ts 1:1.
-- ──────────────────────────────────────────────────────────────

create table if not exists public.site_settings (
  id int2 primary key default 1,
  name text not null default 'Geegee Co',
  wordmark text not null default 'geegee',
  tagline text not null default 'Built Here. Built Different.',
  nav jsonb not null default '[]'::jsonb,            -- NavLink[]
  contact jsonb not null default '{}'::jsonb,         -- SiteSettings["contact"]
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);

create table if not exists public.home_content (
  id int2 primary key default 1,
  hero jsonb not null default '{}'::jsonb,            -- Hero
  what_we_do jsonb not null default '{}'::jsonb,      -- { sectionLine, pillars: Pillar[] }
  ventures_teaser jsonb not null default '{}'::jsonb, -- { headline, supportingLine }
  studio_teaser jsonb not null default '{}'::jsonb,   -- { body, linkLabel }
  contact_band jsonb not null default '{}'::jsonb,    -- { line, ctaLabel, ctaHref }
  updated_at timestamptz not null default now(),
  constraint home_content_singleton check (id = 1)
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  outcome text not null default '',
  tags text[] not null default '{}',
  status text not null default 'in-development'
    check (status in ('live', 'in-development', 'coming-soon')),
  live_url text default '',
  screens text[] not null default '{}',
  featured boolean not null default false,
  display_order int4 not null default 0,
  draft boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ventures (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  what text not null default '',
  status text not null default 'in-development'
    check (status in ('live', 'in-development', 'coming-soon')),
  url text default '',
  display_order int4 not null default 0,
  draft boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ──────────────────────────────────────────────────────────────
-- CLIENT PORTAL (private, RLS-protected)
-- ──────────────────────────────────────────────────────────────

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  company_name text,
  phone text,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.client_projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  description text default '',
  status text not null default 'in_progress'
    check (status in ('in_progress', 'review', 'complete')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.deliverables (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.client_projects (id) on delete cascade,
  file_name text not null,
  file_url text not null,
  file_size int8,
  uploaded_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  project_id uuid references public.client_projects (id) on delete set null,
  amount numeric(10, 2) not null,
  currency text not null default 'KES',
  description text default '',
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'overdue')),
  due_date date,
  created_at timestamptz not null default now()
);

-- ──────────────────────────────────────────────────────────────
-- updated_at TRIGGERS
-- ──────────────────────────────────────────────────────────────

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_updated_at on public.site_settings;
create trigger set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.home_content;
create trigger set_updated_at before update on public.home_content
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.projects;
create trigger set_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.ventures;
create trigger set_updated_at before update on public.ventures
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.client_projects;
create trigger set_updated_at before update on public.client_projects
  for each row execute function public.set_updated_at();

-- auto-create a profile row whenever someone signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, role)
  values (new.id, 'client')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ──────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ──────────────────────────────────────────────────────────────

alter table public.site_settings enable row level security;
alter table public.home_content enable row level security;
alter table public.projects enable row level security;
alter table public.ventures enable row level security;
alter table public.profiles enable row level security;
alter table public.client_projects enable row level security;
alter table public.deliverables enable row level security;
alter table public.invoices enable row level security;

-- helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer stable;

-- site content: anyone can read, only admin can write
drop policy if exists "public read site_settings" on public.site_settings;
create policy "public read site_settings" on public.site_settings
  for select using (true);
drop policy if exists "admin write site_settings" on public.site_settings;
create policy "admin write site_settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public read home_content" on public.home_content;
create policy "public read home_content" on public.home_content
  for select using (true);
drop policy if exists "admin write home_content" on public.home_content;
create policy "admin write home_content" on public.home_content
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public read projects" on public.projects;
create policy "public read projects" on public.projects
  for select using (true);
drop policy if exists "admin write projects" on public.projects;
create policy "admin write projects" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public read ventures" on public.ventures;
create policy "public read ventures" on public.ventures
  for select using (true);
drop policy if exists "admin write ventures" on public.ventures;
create policy "admin write ventures" on public.ventures
  for all using (public.is_admin()) with check (public.is_admin());

-- profiles: a user reads/updates their own row; admin reads/writes all
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles
  for update using (auth.uid() = id or public.is_admin());
drop policy if exists "admin manage profiles" on public.profiles;
create policy "admin manage profiles" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- client_projects: client sees own, admin sees/writes all
drop policy if exists "own client_projects" on public.client_projects;
create policy "own client_projects" on public.client_projects
  for select using (client_id = auth.uid() or public.is_admin());
drop policy if exists "admin manage client_projects" on public.client_projects;
create policy "admin manage client_projects" on public.client_projects
  for all using (public.is_admin()) with check (public.is_admin());

-- deliverables: client sees own (via project ownership), admin all
drop policy if exists "own deliverables" on public.deliverables;
create policy "own deliverables" on public.deliverables
  for select using (
    project_id in (
      select id from public.client_projects where client_id = auth.uid()
    )
    or public.is_admin()
  );
drop policy if exists "admin manage deliverables" on public.deliverables;
create policy "admin manage deliverables" on public.deliverables
  for all using (public.is_admin()) with check (public.is_admin());

-- invoices: client sees own, admin all
drop policy if exists "own invoices" on public.invoices;
create policy "own invoices" on public.invoices
  for select using (client_id = auth.uid() or public.is_admin());
drop policy if exists "admin manage invoices" on public.invoices;
create policy "admin manage invoices" on public.invoices
  for all using (public.is_admin()) with check (public.is_admin());

-- ──────────────────────────────────────────────────────────────
-- SEED DATA — mirrors the current static content exactly, so the
-- live site looks identical the moment this schema is live.
-- ──────────────────────────────────────────────────────────────

insert into public.site_settings (id, name, wordmark, tagline, nav, contact)
values (
  1,
  'Geegee Co',
  'geegee',
  'Built Here. Built Different.',
  '[
    {"label": "Work", "href": "/work"},
    {"label": "Ventures", "href": "/ventures"},
    {"label": "Studio", "href": "/studio"},
    {"label": "Contact", "href": "/contact"}
  ]'::jsonb,
  '{
    "email": "griffins@geegee.co.ke",
    "whatsapp": "254700000000",
    "location": "Nairobi, Kenya",
    "responseTime": "We reply within 24 hours.",
    "availability": "Taking on 1–2 new projects this quarter.",
    "socials": [
      {"label": "LinkedIn", "href": ""},
      {"label": "Instagram", "href": ""},
      {"label": "X", "href": ""}
    ]
  }'::jsonb
)
on conflict (id) do nothing;

insert into public.home_content (id, hero, what_we_do, ventures_teaser, studio_teaser, contact_band)
values (
  1,
  '{
    "kicker": "Built different. Built here.",
    "headlineLines": ["We solve problems.", "We ship products.", "We own a few ourselves."],
    "ctaLabel": "Let''s talk",
    "ctaHref": "/contact"
  }'::jsonb,
  '{
    "sectionLine": "We solve problems — and shape how they''re seen.",
    "pillars": [
      {"name": "Make", "outcome": "Products, platforms, payments and systems — the engineering that actually solves the problem."},
      {"name": "Shape", "outcome": "Brand, identity, design and direction — so the solution gets understood, trusted and remembered."}
    ]
  }'::jsonb,
  '{
    "headline": "Some things we keep.",
    "supportingLine": "We don''t only build for clients. A few ideas we back ourselves — and run."
  }'::jsonb,
  '{
    "body": "Geegee Co is a small Nairobi studio with an owner''s mindset. We build digital products for clients across payments, tourism and the creative world — and we build and run a few of our own. We care about the result more than the deliverable, and it shows in the work.",
    "linkLabel": "Inside the studio"
  }'::jsonb,
  '{
    "line": "Let''s build something.",
    "ctaLabel": "Let''s talk",
    "ctaHref": "/contact"
  }'::jsonb
)
on conflict (id) do nothing;

insert into public.projects (slug, name, outcome, tags, status, live_url, screens, featured, display_order, draft)
values
  ('arverdor', 'Arverdor', 'Turned safari inquiries into booked trips.',
   array['Tourism', 'Next.js', 'Supabase'], 'live', 'https://arverdor.com',
   array['/work/arverdor/1.jpg', '/work/arverdor/2.jpg', '/work/arverdor/3.jpg'],
   true, 1, true),
  ('african-el-suites', 'African El Suites', 'Ran a property''s bookings without the back-and-forth.',
   array['Hospitality', 'SaaS', 'Supabase'], 'live', '',
   array['/work/african-el-suites/1.jpg', '/work/african-el-suites/2.jpg', '/work/african-el-suites/3.jpg'],
   true, 2, true)
on conflict (slug) do nothing;

insert into public.ventures (slug, name, what, status, url, display_order, draft)
values
  ('nfly', 'NFLY', 'Tap or scan to pay — M-Pesa on the everyday places money changes hands.',
   'in-development', '', 1, true),
  ('itinerary-builder', 'Itinerary Builder', 'Knowledge-based trip planning that thinks like a guide.',
   'in-development', '', 2, true)
on conflict (slug) do nothing;

-- ════════════════════════════════════════════════════════════════
-- Done. Next: Settings → API → copy the Project URL and anon key
-- into .env.local (see .env.local.example in the repo).
-- Then go to Table Editor → profiles, sign up through /portal once,
-- find your row, and change role from 'client' to 'admin'.
-- ════════════════════════════════════════════════════════════════

-- Leads (contact form) live in supabase/leads.sql — run it after this file.
