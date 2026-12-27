-- Allow only the authenticated Super Admin to create their own
-- permanent subscription row. This complements the existing trial-only
-- self-insert policy without granting ordinary users lifetime access.
create policy repair_subscriptions_insert_super_admin_lifetime
on public.repair_subscriptions
for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and status = 'lifetime'
  and expires_at is null
  and exists (
    select 1
    from public.repair_admins a
    where a.user_id = (select auth.uid())
      and a.role = 'super_admin'
  )
);
