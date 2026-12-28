-- Allow approved and pending contributions to be attached to an individual component.
alter table public.repair_contributions
  drop constraint if exists repair_contributions_parent_kind_check;

alter table public.repair_contributions
  add constraint repair_contributions_parent_kind_check
  check (parent_kind = any (array['machine'::text, 'module'::text, 'component'::text]));
