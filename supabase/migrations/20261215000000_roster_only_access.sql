-- Lock Payout Pro's data to the admin and the employee roster.
--
-- Before this, the app_data policy was "authenticated full access" (using true,
-- with check true) and the call-recordings bucket let any signed-in user read and
-- upload. Signup is open, so anyone could create an account and then read or
-- rewrite every employee, call, payout and recording.
--
-- After this:
--   * app_data, call recordings: only the admin (is_tailgate_rep) or an email on
--     the po_emp roster can read or write.
--   * A brand-new signup can do exactly one thing: add their own email to the
--     po_signups request list, through request_access(). They can't read it.

create or replace function public.is_roster_member() returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_tailgate_rep()
      or (
        coalesce(auth.jwt() ->> 'email', '') <> ''
        and exists (
          select 1
          from jsonb_array_elements(
                 coalesce((select case when jsonb_typeof(value::jsonb) = 'array' then value::jsonb end
                           from public.app_data where key = 'po_emp'), '[]'::jsonb)
               ) e
          where lower(e->>'email') = lower(auth.jwt() ->> 'email')
        )
      );
$$;

revoke all on function public.is_roster_member() from public, anon;
grant execute on function public.is_roster_member() to authenticated;

-- app_data: roster and admin only.
drop policy if exists "authenticated full access on app_data" on public.app_data;
drop policy if exists "Authenticated access" on public.app_data;
drop policy if exists "Allow all" on public.app_data;
alter table public.app_data enable row level security;

create policy app_data_roster_only on public.app_data
  for all to authenticated
  using (public.is_roster_member())
  with check (public.is_roster_member());

-- Call recordings: roster and admin only.
drop policy if exists "team reads recordings" on storage.objects;
drop policy if exists "callers upload recordings" on storage.objects;

create policy "roster reads recordings" on storage.objects
  for select to authenticated
  using (bucket_id = 'call-recordings' and public.is_roster_member());

create policy "roster uploads recordings" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'call-recordings' and public.is_roster_member());

-- New signups ask for access without being able to read or edit app_data.
create or replace function public.request_access() returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  em text := lower(coalesce(auth.jwt() ->> 'email', ''));
  cur jsonb;
begin
  if em = '' then return; end if;
  if public.is_roster_member() then return; end if;

  select value::jsonb into cur from public.app_data where key = 'po_signups' for update;
  if cur is null or jsonb_typeof(cur) <> 'array' then cur := '[]'::jsonb; end if;

  if exists (select 1 from jsonb_array_elements(cur) e where lower(e->>'email') = em) then
    return;
  end if;
  if jsonb_array_length(cur) >= 200 then return; end if;  -- no flooding the list

  cur := cur || jsonb_build_array(jsonb_build_object('email', em, 'requestedAt', now()));
  insert into public.app_data (key, value) values ('po_signups', cur::text)
    on conflict (key) do update set value = excluded.value;
end;
$$;

revoke all on function public.request_access() from public, anon;
grant execute on function public.request_access() to authenticated;
