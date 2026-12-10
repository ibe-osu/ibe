-- 0010_recruiter_contacts_admin_only.sql
--
-- The recruiter database (0009) goes back to e-board only while e-board
-- decides who it should be offered to (VP of Tech, 2026-12-10). E-board
-- members hold the admin role. Reads move from any active member to admins;
-- insert, update and delete were already admin only.

drop policy recruiter_contacts_member_read on public.recruiter_contacts;

create policy recruiter_contacts_admin_read on public.recruiter_contacts
  for select
  to authenticated
  using ((select public.is_admin()));
