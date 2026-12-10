-- 0009_recruiter_contacts.sql
--
-- The members-only recruiter database behind /members/recruiter-database:
-- the companies corporate relations works with and the people to contact at
-- each. One row per contact; the company fields repeat on each of its rows
-- because there are about 50 companies and nothing else references them.
--
-- The VP of Tech decided on 2026-12-09 that every active member may see
-- every contact, email included. Corporate relations' internal columns
-- (outreach wave, RSVP, lunch tables, relationship status) stay in their
-- spreadsheet and are never loaded. Phone numbers stay out, as everywhere.
--
-- Rows are loaded by an officer from private/recruiter-contacts.csv with
-- scripts/recruiters/build-seed.ts, never by app code. Same walls as the
-- alumni tables (0005): requireMember() on the page, then RLS.

create table public.recruiter_contacts (
  id                bigint generated always as identity primary key,
  company           text not null,
  -- The alumni directory's industry buckets (src/lib/alumni/industry.ts),
  -- so the two databases filter the same way.
  industry          text not null check (industry in (
    'Consulting', 'Finance & Banking', 'Technology', 'Consumer Goods & Retail',
    'Engineering & Manufacturing', 'Healthcare', 'Energy',
    'Government & Nonprofit', 'Law', 'Other'
  )),
  sponsorship       text check (sponsorship in ('Program sponsor', 'Capstone sponsor')),
  -- IBE alumni work here (from corporate relations' notes, not the alumni table).
  alumni_at_company boolean not null default false,
  -- Order within the company: the main contact first.
  position          int  not null check (position >= 0),
  name              text,
  -- "Main contact", "Campus Recruiter", "Secondary contact", ...
  role              text,
  email             text check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  updated_at        timestamptz not null default now(),
  unique (company, position),
  check (name is not null or email is not null)
);

alter table public.recruiter_contacts enable row level security;
alter table public.recruiter_contacts force  row level security;

-- No per-table revokes: 0006's default privileges already leave anon with
-- nothing and authenticated with only the CRUD verbs, which RLS filters.

create policy recruiter_contacts_member_read on public.recruiter_contacts
  for select
  to authenticated
  using ((select public.is_active_member()));

create policy recruiter_contacts_admin_insert on public.recruiter_contacts
  for insert
  to authenticated
  with check ((select public.is_admin()));

create policy recruiter_contacts_admin_update on public.recruiter_contacts
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy recruiter_contacts_admin_delete on public.recruiter_contacts
  for delete
  to authenticated
  using ((select public.is_admin()));
