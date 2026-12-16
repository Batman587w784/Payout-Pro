-- Creator applications and newsletter signups from the tailgateofficial.com homepage.
-- The website can only ADD rows. Nobody can read, change or delete them from the browser;
-- only the Tailgate rep account (shuffman@tailgateofficial.com) can read them.
create table if not exists public.website_leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('creator','newsletter')),
  name text check (char_length(name) <= 120),
  email text not null check (char_length(email) between 3 and 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  handles text check (char_length(handles) <= 300),
  audience text check (audience is null or audience in ('Youth sports parents','Coaches and athletic directors','Greek life','Local community')),
  message text check (char_length(message) <= 2000)
);

alter table public.website_leads enable row level security;

revoke all on public.website_leads from anon, authenticated;
grant insert (kind, name, email, handles, audience, message) on public.website_leads to anon, authenticated;
grant select on public.website_leads to authenticated;

drop policy if exists website_leads_insert on public.website_leads;
create policy website_leads_insert on public.website_leads
  for insert to anon, authenticated with check (true);

drop policy if exists website_leads_rep_reads on public.website_leads;
create policy website_leads_rep_reads on public.website_leads
  for select to authenticated using (public.is_tailgate_rep());
