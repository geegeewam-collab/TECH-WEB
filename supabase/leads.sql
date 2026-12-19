-- ──────────────────────────────────────────────────────────────
-- LEADS (contact form submissions)
-- Run this once in Supabase → SQL Editor. Safe to re-run.
-- Visitors can INSERT only; only admins can read/update/delete.
-- ──────────────────────────────────────────────────────────────

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text default '' check (char_length(phone) <= 40),
  need text default '' check (char_length(need) <= 60),
  budget text default '' check (char_length(budget) <= 60),
  message text not null check (char_length(message) between 1 and 4000),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'won', 'lost')),
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.leads enable row level security;

drop policy if exists "anyone can submit a lead" on public.leads;
create policy "anyone can submit a lead" on public.leads
  for insert to anon, authenticated
  with check (status = 'new');

drop policy if exists "admin manage leads" on public.leads;
create policy "admin manage leads" on public.leads
  for all using (public.is_admin()) with check (public.is_admin());

drop trigger if exists set_updated_at on public.leads;
create trigger set_updated_at before update on public.leads
  for each row execute function public.set_updated_at();
