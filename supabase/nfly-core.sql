-- ════════════════════════════════════════════════════════════════
-- NFLY Core v1 — Device Registry, Identity, Interactions, Leads
-- Run once in Supabase → SQL Editor. Safe to re-run.
-- Requires the main schema.sql (public.is_admin, public.set_updated_at).
--
-- Design: every table is admin-only under RLS. The public tap page
-- never reads tables directly — it calls three SECURITY DEFINER
-- functions (nfly_resolve, nfly_log_tap, nfly_submit_lead) that expose
-- only what a tapped card should reveal, so nobody can enumerate people
-- or devices through the anon key.
-- ════════════════════════════════════════════════════════════════

-- 01 Identity & Organisation ───────────────────────────────────

create table if not exists public.nfly_orgs (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 160),
  created_at timestamptz not null default now()
);

create table if not exists public.nfly_people (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.nfly_orgs (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  title text not null default '' check (char_length(title) <= 120),
  company text not null default '' check (char_length(company) <= 160),
  phone text not null default '' check (char_length(phone) <= 20),
  whatsapp text not null default '' check (char_length(whatsapp) <= 20),
  email text not null default '' check (char_length(email) <= 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 02 Device Registry ───────────────────────────────────────────
-- A device is a physical thing (card, tag, sticker). `service` says
-- what a tap on it does — the hardware and the service are separate,
-- so a device can be reassigned or suspended without touching the chip.

create table if not exists public.nfly_devices (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Za-z0-9-]{3,40}$'),
  kind text not null default 'card'
    check (kind in ('card', 'tag', 'sticker', 'other')),
  service text not null default 'smart-sales'
    check (service in ('smart-sales', 'reviews', 'hospitality', 'access', 'track')),
  person_id uuid references public.nfly_people (id) on delete set null,
  org_id uuid references public.nfly_orgs (id) on delete set null,
  status text not null default 'active'
    check (status in ('active', 'suspended', 'unassigned')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 03 Interaction Engine ────────────────────────────────────────

create table if not exists public.nfly_interactions (
  id bigint generated always as identity primary key,
  device_id uuid references public.nfly_devices (id) on delete cascade,
  code text not null,
  kind text not null default 'tap',
  user_agent text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists nfly_interactions_device_idx
  on public.nfly_interactions (device_id, created_at desc);

-- 05 Service Engine: Smart Sales leads ─────────────────────────

create table if not exists public.nfly_leads (
  id uuid primary key default gen_random_uuid(),
  device_id uuid references public.nfly_devices (id) on delete set null,
  person_id uuid references public.nfly_people (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 3 and 40),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'won', 'lost')),
  created_at timestamptz not null default now()
);

-- updated_at triggers ──────────────────────────────────────────

drop trigger if exists set_updated_at on public.nfly_people;
create trigger set_updated_at before update on public.nfly_people
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.nfly_devices;
create trigger set_updated_at before update on public.nfly_devices
  for each row execute function public.set_updated_at();

-- 08 Security: RLS — admin only on every table ─────────────────

alter table public.nfly_orgs enable row level security;
alter table public.nfly_people enable row level security;
alter table public.nfly_devices enable row level security;
alter table public.nfly_interactions enable row level security;
alter table public.nfly_leads enable row level security;

do $$
declare t text;
begin
  foreach t in array array['nfly_orgs','nfly_people','nfly_devices','nfly_interactions','nfly_leads']
  loop
    execute format('drop policy if exists "admin manage %1$s" on public.%1$s', t);
    execute format(
      'create policy "admin manage %1$s" on public.%1$s for all using (public.is_admin()) with check (public.is_admin())',
      t);
  end loop;
end $$;

-- 04 Routing Engine: what a tapped code resolves to ────────────
-- Returns null for unknown/suspended/unassigned devices.

create or replace function public.nfly_resolve(p_code text)
returns jsonb
language sql security definer stable
set search_path = public
as $$
  select jsonb_build_object(
    'code', d.code,
    'service', d.service,
    'name', p.name,
    'title', p.title,
    'company', coalesce(nullif(p.company, ''), o.name, ''),
    'phone', p.phone,
    'whatsapp', p.whatsapp,
    'email', p.email
  )
  from public.nfly_devices d
  join public.nfly_people p on p.id = d.person_id
  left join public.nfly_orgs o on o.id = d.org_id
  where upper(d.code) = upper(p_code) and d.status = 'active'
  limit 1;
$$;

create or replace function public.nfly_log_tap(p_code text, p_ua text default '')
returns void
language sql security definer
set search_path = public
as $$
  insert into public.nfly_interactions (device_id, code, kind, user_agent)
  select d.id, d.code, 'tap', left(coalesce(p_ua, ''), 300)
  from public.nfly_devices d
  where upper(d.code) = upper(p_code);
$$;

create or replace function public.nfly_submit_lead(p_code text, p_name text, p_phone text)
returns boolean
language plpgsql security definer
set search_path = public
as $$
declare d public.nfly_devices;
begin
  if char_length(trim(coalesce(p_name, ''))) = 0
     or char_length(trim(coalesce(p_phone, ''))) < 3 then
    return false;
  end if;

  select * into d from public.nfly_devices
  where upper(code) = upper(p_code) and status = 'active';
  if not found then return false; end if;

  insert into public.nfly_leads (device_id, person_id, name, phone)
  values (d.id, d.person_id, left(trim(p_name), 120), left(trim(p_phone), 40));
  return true;
end;
$$;

grant execute on function public.nfly_resolve(text) to anon, authenticated;
grant execute on function public.nfly_log_tap(text, text) to anon, authenticated;
grant execute on function public.nfly_submit_lead(text, text, text) to anon, authenticated;
