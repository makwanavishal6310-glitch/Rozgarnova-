-- RozgarNova production database starter
-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

do $$ begin
  create type public.user_role as enum ('candidate','employer','admin');
exception when duplicate_object then null;
end $$;
do $$ begin
  create type public.employer_status as enum ('pending','approved','rejected','suspended');
exception when duplicate_object then null;
end $$;
do $$ begin
  create type public.job_status as enum ('draft','pending_review','published','rejected','closed');
exception when duplicate_object then null;
end $$;
do $$ begin
  create type public.application_status as enum ('submitted','reviewing','shortlisted','rejected','hired');
exception when duplicate_object then null;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role public.user_role not null default 'candidate',
  phone text,
  city text,
  state text,
  created_at timestamptz not null default now()
);

create table if not exists public.employers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  company_name text not null,
  website text,
  work_email text,
  verification_status public.employer_status not null default 'pending',
  verification_note text,
  created_at timestamptz not null default now(),
  unique(owner_id)
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers(id) on delete cascade,
  title text not null,
  description text not null,
  category text not null,
  location text not null,
  work_mode text not null check (work_mode in ('Remote','Hybrid','On-site')),
  experience text not null,
  salary_min numeric,
  salary_max numeric,
  application_url text,
  status public.job_status not null default 'pending_review',
  created_at timestamptz not null default now(),
  expires_at timestamptz
);

create table if not exists public.saved_jobs (
  user_id uuid references public.profiles(id) on delete cascade,
  job_id uuid references public.jobs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id, job_id)
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  candidate_id uuid not null references public.profiles(id) on delete cascade,
  resume_url text,
  cover_note text,
  status public.application_status not null default 'submitted',
  created_at timestamptz not null default now(),
  unique(job_id, candidate_id)
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  job_id uuid references public.jobs(id) on delete set null,
  company_or_job text not null,
  reason text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.employers enable row level security;
alter table public.jobs enable row level security;
alter table public.saved_jobs enable row level security;
alter table public.applications enable row level security;
alter table public.reports enable row level security;

create policy "public can read published jobs" on public.jobs
for select using (
  status = 'published'
  and exists (
    select 1 from public.employers e
    where e.id = jobs.employer_id and e.verification_status = 'approved'
  )
);

create policy "users can read own profile" on public.profiles
for select using (auth.uid() = id);

create policy "users can create own profile" on public.profiles
for insert with check (auth.uid() = id);

create policy "users can update own profile" on public.profiles
for update using (auth.uid() = id);

create policy "users can read own employer" on public.employers
for select using (auth.uid() = owner_id);

create policy "public can read approved employers" on public.employers
for select to anon, authenticated
using (verification_status = 'approved');

create policy "users can create own employer" on public.employers
for insert with check (auth.uid() = owner_id);

create policy "employers can read their jobs" on public.jobs
for select using (
  exists (select 1 from public.employers e where e.id = jobs.employer_id and e.owner_id = auth.uid())
);

create policy "employers can create their jobs" on public.jobs
for insert with check (
  exists (select 1 from public.employers e where e.id = employer_id and e.owner_id = auth.uid())
);

create policy "employers can update their jobs" on public.jobs
for update using (
  exists (select 1 from public.employers e where e.id = employer_id and e.owner_id = auth.uid())
);

create policy "candidates manage saved jobs" on public.saved_jobs
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "candidates create applications" on public.applications
for insert with check (auth.uid() = candidate_id);

create policy "candidates read own applications" on public.applications
for select using (auth.uid() = candidate_id);

create policy "users create reports" on public.reports
for insert with check (auth.uid() = reporter_id or reporter_id is null);


-- Automatically create a candidate profile whenever a new Auth user signs up.
create or replace function public.handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'candidate'::public.user_role
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute function public.handle_new_user_profile();

insert into public.profiles (id, full_name, role)
select u.id, coalesce(u.raw_user_meta_data ->> 'full_name',''), 'candidate'::public.user_role
from auth.users u
where not exists (select 1 from public.profiles p where p.id=u.id);
