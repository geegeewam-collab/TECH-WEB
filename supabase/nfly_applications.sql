-- Applications for Smart Sales cards. Run once in the Supabase SQL Editor,
-- after schema.sql. Safe to run again.
create table if not exists public.nfly_applications (
  id uuid primary key default gen_random_uuid(),
  company text not null check (char_length(company) between 1 and 120),
  person text not null check (char_length(person) between 1 and 100),
  phone text not null check (char_length(phone) between 9 and 30),
  email text not null check (char_length(email) between 5 and 160),
  sells text not null default '' check (char_length(sells) <= 300),
  cards int not null check (cards between 10 and 1000),
  status text not null default 'new'
    check (status in ('new', 'called', 'checked', 'deposit_paid', 'live', 'closed')),
  notes text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists nfly_applications_recent
  on public.nfly_applications (created_at desc);

alter table public.nfly_applications enable row level security;
drop policy if exists "admin manage nfly_applications" on public.nfly_applications;
create policy "admin manage nfly_applications" on public.nfly_applications
  for all using (public.is_admin()) with check (public.is_admin());

-- Visitors can only send an application through this function. They can never read one.
create or replace function public.apply_for_cards(
  p_company text, p_person text, p_phone text, p_email text, p_sells text, p_cards int
) returns void language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from nfly_applications where created_at > now() - interval '1 hour') >= 100 then
    raise exception 'too many applications';
  end if;
  -- Sending twice in a day corrects the first one, unless we have already acted on it.
  update nfly_applications
     set company = p_company, person = p_person, email = p_email, sells = coalesce(p_sells, ''), cards = p_cards
   where phone = p_phone and status = 'new' and created_at > now() - interval '1 day';
  if not found then
    insert into nfly_applications (company, person, phone, email, sells, cards)
    values (p_company, p_person, p_phone, p_email, coalesce(p_sells, ''), p_cards);
  end if;
end $$;
revoke all on function public.apply_for_cards(text, text, text, text, text, int) from public;
grant execute on function public.apply_for_cards(text, text, text, text, text, int) to anon, authenticated;
