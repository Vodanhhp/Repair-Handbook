-- Keep Repair Handbook Super Admin permanently entitled.
-- Super Admin is identified by public.repair_admins.role = 'super_admin'.
-- Normal users retain the existing trial/expiry behavior.

create or replace function public.repair_ensure_subscription()
returns jsonb
language plpgsql
set search_path to ''
as $function$
declare
  v_row public.repair_subscriptions%rowtype;
  v_email text;
  v_now timestamptz := now();
  v_is_super_admin boolean;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  v_email := (select auth.jwt()) ->> 'email';
  if v_email is null or length(trim(v_email)) = 0 then
    raise exception 'Verified email is required';
  end if;

  select exists (
    select 1 from public.repair_admins a
    where a.user_id = (select auth.uid()) and a.role = 'super_admin'
  ) into v_is_super_admin;

  if v_is_super_admin then
    insert into public.repair_subscriptions
      (user_id, email, status, trial_started_at, expires_at)
    values
      ((select auth.uid()), v_email, 'lifetime', v_now, null)
    on conflict (user_id) do update
      set email = excluded.email,
          status = 'lifetime',
          expires_at = null,
          updated_at = v_now;

    select * into v_row
    from public.repair_subscriptions s
    where s.user_id = (select auth.uid());

    return to_jsonb(v_row);
  end if;

  insert into public.repair_subscriptions
    (user_id, email, status, trial_started_at, expires_at)
  values
    ((select auth.uid()), v_email, 'trial', v_now, v_now + interval '1 month')
  on conflict (user_id) do nothing;

  select * into v_row
  from public.repair_subscriptions s
  where s.user_id = (select auth.uid());

  if not found then
    raise exception 'Repair subscription could not be initialized';
  end if;

  return to_jsonb(v_row);
end;
$function$;

create or replace function public.repair_admin_extend_subscription(
  p_user_id uuid,
  p_plan text,
  p_note text default null
)
returns jsonb
language plpgsql
set search_path to ''
as $function$
declare
  v_row public.repair_subscriptions%rowtype;
  v_old_expiry timestamptz;
  v_new_expiry timestamptz;
  v_new_status text;
  v_base timestamptz;
begin
  if (select auth.uid()) is null
     or not exists (
       select 1 from public.repair_admins a
       where a.user_id = (select auth.uid()) and a.role = 'super_admin'
     ) then
    raise exception 'Super Admin permission required';
  end if;

  if exists (
    select 1 from public.repair_admins a
    where a.user_id = p_user_id and a.role = 'super_admin'
  ) then
    raise exception 'Super Admin accounts are permanent and cannot be renewed';
  end if;

  if p_plan not in ('3days','1month','1year','lifetime') then
    raise exception 'Unsupported renewal plan';
  end if;

  select * into v_row
  from public.repair_subscriptions s
  where s.user_id = p_user_id
  for update;

  if not found then
    raise exception 'Subscription not found';
  end if;

  v_old_expiry := v_row.expires_at;

  if p_plan = 'lifetime' then
    v_new_expiry := null;
    v_new_status := 'lifetime';
  else
    v_base := greatest(coalesce(v_row.expires_at, now()), now());
    if p_plan = '3days' then
      v_new_expiry := v_base + interval '3 days';
    elsif p_plan = '1month' then
      v_new_expiry := v_base + interval '1 month';
    else
      v_new_expiry := v_base + interval '1 year';
    end if;
    v_new_status := 'active';
  end if;

  update public.repair_subscriptions
  set status = v_new_status,
      expires_at = v_new_expiry,
      updated_at = now()
  where user_id = p_user_id
  returning * into v_row;

  insert into public.repair_subscription_events
    (user_id, admin_id, plan, previous_expiry, new_expiry, note)
  values
    (p_user_id, (select auth.uid()), p_plan, v_old_expiry, v_new_expiry,
     nullif(trim(coalesce(p_note,'')), ''));

  return to_jsonb(v_row);
end;
$function$;

create or replace function public.repair_admin_set_blocked(
  p_user_id uuid,
  p_blocked boolean,
  p_note text default null
)
returns jsonb
language plpgsql
set search_path to ''
as $function$
declare
  v_row public.repair_subscriptions%rowtype;
  v_old_expiry timestamptz;
begin
  if (select auth.uid()) is null
     or not exists (
       select 1 from public.repair_admins a
       where a.user_id = (select auth.uid()) and a.role = 'super_admin'
     ) then
    raise exception 'Super Admin permission required';
  end if;

  if exists (
    select 1 from public.repair_admins a
    where a.user_id = p_user_id and a.role = 'super_admin'
  ) then
    raise exception 'Super Admin accounts cannot be blocked';
  end if;

  select * into v_row
  from public.repair_subscriptions s
  where s.user_id = p_user_id
  for update;

  if not found then
    raise exception 'Subscription not found';
  end if;

  v_old_expiry := v_row.expires_at;

  update public.repair_subscriptions
  set status = case
        when p_blocked then 'blocked'
        when expires_at is null then 'lifetime'
        when expires_at <= now() then 'expired'
        else 'active'
      end,
      updated_at = now()
  where user_id = p_user_id
  returning * into v_row;

  insert into public.repair_subscription_events
    (user_id, admin_id, plan, previous_expiry, new_expiry, note)
  values
    (p_user_id, (select auth.uid()),
     case when p_blocked then 'blocked' else 'unblocked' end,
     v_old_expiry, v_row.expires_at,
     nullif(trim(coalesce(p_note,'')), ''));

  return to_jsonb(v_row);
end;
$function$;
