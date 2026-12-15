create extension if not exists pgcrypto with schema extensions;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  audit_type text not null check (audit_type in ('electricity','solar','comparison','custom')),
  title text not null default 'Untitled audit',
  source_filename text,
  status text not null default 'queued' check (status in ('queued','processing','completed','failed')),
  summary jsonb not null default '{}'::jsonb,
  result jsonb not null default '{}'::jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);

create index audit_runs_user_created_idx on public.audit_runs (user_id, created_at desc);
create index audit_runs_status_idx on public.audit_runs (status);

create table public.audit_findings (
  id uuid primary key default gen_random_uuid(),
  audit_id uuid not null references public.audit_runs(id) on delete cascade,
  category text not null,
  severity text not null check (severity in ('info','low','medium','high','critical')),
  title text not null,
  description text,
  evidence jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index audit_findings_audit_idx on public.audit_findings (audit_id, created_at);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger audit_runs_set_updated_at
before update on public.audit_runs
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.audit_runs enable row level security;
alter table public.audit_findings enable row level security;

create policy "profiles_select_own"
on public.profiles for select to authenticated
using (id = (select auth.uid()));

create policy "profiles_insert_own"
on public.profiles for insert to authenticated
with check (id = (select auth.uid()));

create policy "profiles_update_own"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy "audit_runs_select_own"
on public.audit_runs for select to authenticated
using (user_id = (select auth.uid()));

create policy "audit_runs_insert_own"
on public.audit_runs for insert to authenticated
with check (user_id = (select auth.uid()));

create policy "audit_runs_update_own"
on public.audit_runs for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

create policy "audit_runs_delete_own"
on public.audit_runs for delete to authenticated
using (user_id = (select auth.uid()));

create policy "audit_findings_select_own"
on public.audit_findings for select to authenticated
using (
  exists (
    select 1 from public.audit_runs ar
    where ar.id = audit_findings.audit_id
      and ar.user_id = (select auth.uid())
  )
);

create policy "audit_findings_insert_own"
on public.audit_findings for insert to authenticated
with check (
  exists (
    select 1 from public.audit_runs ar
    where ar.id = audit_findings.audit_id
      and ar.user_id = (select auth.uid())
  )
);

create policy "audit_findings_update_own"
on public.audit_findings for update to authenticated
using (
  exists (
    select 1 from public.audit_runs ar
    where ar.id = audit_findings.audit_id
      and ar.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.audit_runs ar
    where ar.id = audit_findings.audit_id
      and ar.user_id = (select auth.uid())
  )
);

create policy "audit_findings_delete_own"
on public.audit_findings for delete to authenticated
using (
  exists (
    select 1 from public.audit_runs ar
    where ar.id = audit_findings.audit_id
      and ar.user_id = (select auth.uid())
  )
);

grant usage on schema public to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.audit_runs to authenticated;
grant select, insert, update, delete on public.audit_findings to authenticated;
