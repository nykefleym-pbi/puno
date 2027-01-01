-- Punô Unlimited: one payment, no account.
--
-- What lives here is only who bought the unlock. The savings record stays in
-- the phone's own storage and is never sent to this database.
--
-- Who may do what:
--   the app (anon, authenticated)  reads its own rows, writes nothing
--   Edge Functions (service_role)  write, and only through the functions below
--   the owner (SQL editor)         support_recovery_code()

-- Tables ---------------------------------------------------------------------

create table public.purchases (
  -- Also the reference number the gateway sends back.
  id uuid primary key default gen_random_uuid(),
  -- A cleaned-up anonymous user must not take the sales record with it.
  user_id uuid references auth.users (id) on delete set null,
  entitlement text not null check (entitlement = 'unlimited_alkansya'),
  provider text not null,
  provider_checkout_id text,
  checkout_url text,
  provider_payment_id text,
  amount integer not null check (amount > 0), -- centavos
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'pending'
    check (status in ('pending', 'failed', 'cancelled', 'paid', 'refunded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz,
  refunded_at timestamptz,
  last_checked_at timestamptz,
  unique (provider, provider_checkout_id),
  unique (provider, provider_payment_id)
);
create index purchases_user on public.purchases (user_id);
-- One open purchase at a time, so two taps can't open two bills.
create unique index purchases_one_open on public.purchases (user_id, entitlement)
  where status in ('pending', 'failed');

-- The thing that was bought. It belongs to a purchase, not to a phone.
create table public.entitlements (
  id uuid primary key default gen_random_uuid(),
  identifier text not null check (identifier = 'unlimited_alkansya'),
  status text not null default 'active' check (status in ('active', 'revoked')),
  purchase_id uuid not null unique references public.purchases (id),
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

-- The phones that hold it: the one that bought it, and those that restored it.
create table public.entitlement_users (
  entitlement_id uuid not null references public.entitlements (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  via text not null check (via in ('purchase', 'recovery')),
  created_at timestamptz not null default now(),
  primary key (entitlement_id, user_id)
);
create index entitlement_users_user on public.entitlement_users (user_id);

-- Only the SHA-256 of a code. The code itself is shown once and never stored.
create table public.recovery_codes (
  entitlement_id uuid primary key references public.entitlements (id) on delete cascade,
  code_hash text not null unique check (code_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now()
);

create table public.recovery_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  ip_hash text not null,
  ok boolean not null,
  at timestamptz not null default now()
);
create index recovery_attempts_user on public.recovery_attempts (user_id, at);
create index recovery_attempts_ip on public.recovery_attempts (ip_hash, at);

-- One row per event the gateway sent. The primary key is what makes a repeated
-- webhook do nothing. No payload is kept, since it can hold a payer's name.
create table public.webhook_events (
  provider text not null,
  event_id text not null,
  type text not null,
  result text not null,
  received_at timestamptz not null default now(),
  primary key (provider, event_id)
);

create table public.refunds (
  provider text not null,
  refund_id text not null,
  payment_id text not null,
  amount integer not null,
  currency text not null,
  status text not null check (status in ('pending', 'succeeded', 'failed')),
  updated_at timestamptz not null default now(),
  primary key (provider, refund_id)
);
create index refunds_payment on public.refunds (provider, payment_id);

-- Row level security ----------------------------------------------------------

alter table public.purchases enable row level security;
alter table public.entitlements enable row level security;
alter table public.entitlement_users enable row level security;
alter table public.recovery_codes enable row level security;
alter table public.recovery_attempts enable row level security;
alter table public.webhook_events enable row level security;
alter table public.refunds enable row level security;

revoke all on public.purchases, public.entitlements, public.entitlement_users,
  public.recovery_codes, public.recovery_attempts, public.webhook_events, public.refunds
  from public, anon, authenticated;
grant select, insert, update, delete on public.purchases, public.entitlements,
  public.entitlement_users, public.recovery_codes, public.recovery_attempts,
  public.webhook_events, public.refunds to service_role;

-- The app may look at its own rows. There is no insert, update or delete policy
-- and no such grant, so nothing the app sends can create an unlock.
grant select (id, entitlement, amount, currency, status, created_at, paid_at, refunded_at)
  on public.purchases to authenticated;
grant select (id, identifier, status, created_at) on public.entitlements to authenticated;
grant select on public.entitlement_users to authenticated;

create policy "own purchases" on public.purchases
  for select to authenticated using (user_id = (select auth.uid()));
create policy "own links" on public.entitlement_users
  for select to authenticated using (user_id = (select auth.uid()));
create policy "own unlock" on public.entitlements
  for select to authenticated using (
    exists (
      select 1 from public.entitlement_users eu
      where eu.entitlement_id = entitlements.id and eu.user_id = (select auth.uid())
    )
  );

-- Functions, for Edge Functions only -----------------------------------------

create function public.has_entitlement(p_user uuid, p_entitlement text)
returns boolean language sql stable set search_path = '' as $$
  select exists (
    select 1 from public.entitlement_users eu
    join public.entitlements e on e.id = eu.entitlement_id
    where eu.user_id = p_user and e.identifier = p_entitlement and e.status = 'active'
  );
$$;

-- Opens a purchase, or hands back the one already open.
create function public.start_purchase(
  p_user uuid, p_entitlement text, p_provider text, p_amount integer, p_currency text
) returns jsonb language plpgsql set search_path = '' as $$
declare
  v_row public.purchases;
  v_stale public.purchases;
begin
  perform pg_advisory_xact_lock(hashtextextended('buy:' || p_user || p_entitlement, 0));

  if public.has_entitlement(p_user, p_entitlement) then
    return jsonb_build_object('state', 'owned');
  end if;

  select * into v_row from public.purchases
    where user_id = p_user and entitlement = p_entitlement and status in ('pending', 'failed')
    for update;
  if found then
    if v_row.provider = p_provider and v_row.amount = p_amount and v_row.currency = p_currency then
      return jsonb_build_object('state', 'open', 'id', v_row.id,
        'checkout_id', v_row.provider_checkout_id, 'checkout_url', v_row.checkout_url);
    end if;
    -- The price or the gateway changed since. Close the old bill.
    update public.purchases set status = 'cancelled', updated_at = now()
      where id = v_row.id returning * into v_stale;
  end if;

  if (select count(*) from public.purchases
      where user_id = p_user and created_at > now() - interval '1 hour') >= 10 then
    return jsonb_build_object('state', 'slow');
  end if;

  insert into public.purchases (user_id, entitlement, provider, amount, currency)
    values (p_user, p_entitlement, p_provider, p_amount, p_currency)
    returning * into v_row;
  return jsonb_build_object('state', 'new', 'id', v_row.id,
    'stale_provider', v_stale.provider, 'stale_checkout_id', v_stale.provider_checkout_id);
end;
$$;

-- The first checkout attached wins. A second one is told which won.
create function public.attach_checkout(p_purchase uuid, p_checkout_id text, p_checkout_url text)
returns jsonb language plpgsql set search_path = '' as $$
declare
  v_row public.purchases;
begin
  update public.purchases
    set provider_checkout_id = p_checkout_id, checkout_url = p_checkout_url, updated_at = now()
    where id = p_purchase and provider_checkout_id is null and status = 'pending';
  select * into v_row from public.purchases where id = p_purchase;
  return jsonb_build_object('checkout_id', v_row.provider_checkout_id,
    'checkout_url', v_row.checkout_url, 'status', v_row.status);
end;
$$;

-- Adds up what was really sent back for a payment. A full refund takes the
-- unlock away. A partial one is only recorded.
create function public.settle_refunds(p_purchase uuid)
returns text language plpgsql set search_path = '' as $$
declare
  v_row public.purchases;
  v_back bigint;
begin
  select * into v_row from public.purchases where id = p_purchase for update;
  select coalesce(sum(amount), 0) into v_back from public.refunds
    where provider = v_row.provider and payment_id = v_row.provider_payment_id
      and currency = v_row.currency and status = 'succeeded';
  if v_back = 0 then return 'recorded'; end if;
  if v_back < v_row.amount then return 'partial_refund'; end if;
  update public.purchases set status = 'refunded', refunded_at = coalesce(refunded_at, now()),
    updated_at = now() where id = v_row.id;
  update public.entitlements set status = 'revoked', revoked_at = coalesce(revoked_at, now())
    where purchase_id = v_row.id;
  return 'refunded';
end;
$$;

-- The only place an unlock is granted.
--
-- p_event_id is null when an Edge Function asked the gateway itself instead of
-- being told by a webhook. Everything is checked against the row we wrote when
-- the purchase was opened, never against anything the app said.
create function public.record_payment(
  p_provider text, p_event_id text, p_event_type text,
  p_reference text, p_checkout_id text, p_payment_id text,
  p_amount integer, p_currency text, p_status text
) returns text language plpgsql set search_path = '' as $$
declare
  v_row public.purchases;
  v_result text;
  v_entitlement uuid;
  v_reference uuid := case
    when p_reference ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then p_reference::uuid end;
begin
  if p_status not in ('paid', 'failed') then
    raise exception 'unknown payment status %', p_status;
  end if;

  if p_event_id is not null then
    insert into public.webhook_events (provider, event_id, type, result)
      values (p_provider, p_event_id, p_event_type, 'started') on conflict do nothing;
    if not found then return 'duplicate'; end if;
  end if;

  -- Same lock as record_refund, so a refund that comes first is not missed.
  if p_payment_id is not null then
    perform pg_advisory_xact_lock(hashtextextended('pay:' || p_provider || p_payment_id, 0));
  end if;

  select * into v_row from public.purchases
    where provider = p_provider
      and (id = v_reference or (p_reference is null and provider_checkout_id = p_checkout_id))
    for update;

  if not found then
    v_result := 'unknown';
  elsif v_row.provider_checkout_id is null then
    -- The webhook beat our own write. Let the gateway send it again.
    if p_event_id is not null then
      delete from public.webhook_events where provider = p_provider and event_id = p_event_id;
    end if;
    return 'retry';
  elsif v_row.provider_checkout_id is distinct from p_checkout_id then
    v_result := 'mismatch';
  elsif p_status = 'failed' then
    if v_row.status = 'pending' then
      update public.purchases set status = 'failed', updated_at = now() where id = v_row.id;
      v_result := 'failed';
    else
      v_result := 'ignored';
    end if;
  elsif p_amount is distinct from v_row.amount or upper(p_currency) is distinct from v_row.currency
    or p_payment_id is null
    or exists (select 1 from public.purchases where provider = p_provider
                 and provider_payment_id = p_payment_id and id <> v_row.id) then
    v_result := 'mismatch';
  elsif v_row.status in ('paid', 'refunded') then
    v_result := 'ignored';
  else
    -- Also reached from 'cancelled': if the money arrived after all, honour it.
    update public.purchases set status = 'paid', provider_payment_id = p_payment_id,
      paid_at = now(), updated_at = now() where id = v_row.id;
    insert into public.entitlements (identifier, purchase_id)
      values (v_row.entitlement, v_row.id) returning id into v_entitlement;
    if v_row.user_id is not null then
      insert into public.entitlement_users (entitlement_id, user_id, via)
        values (v_entitlement, v_row.user_id, 'purchase');
    end if;
    v_result := 'granted';
    if public.settle_refunds(v_row.id) = 'refunded' then v_result := 'refunded'; end if;
  end if;

  if p_event_id is not null then
    update public.webhook_events set result = v_result
      where provider = p_provider and event_id = p_event_id;
  end if;
  return v_result;
end;
$$;

create function public.record_refund(
  p_provider text, p_event_id text, p_event_type text,
  p_refund_id text, p_payment_id text, p_amount integer, p_currency text, p_status text
) returns text language plpgsql set search_path = '' as $$
declare
  v_purchase uuid;
  v_result text;
begin
  insert into public.webhook_events (provider, event_id, type, result)
    values (p_provider, p_event_id, p_event_type, 'started') on conflict do nothing;
  if not found then return 'duplicate'; end if;

  perform pg_advisory_xact_lock(hashtextextended('pay:' || p_provider || p_payment_id, 0));

  insert into public.refunds (provider, refund_id, payment_id, amount, currency, status)
    values (p_provider, p_refund_id, p_payment_id, p_amount, upper(p_currency), p_status)
    on conflict (provider, refund_id) do update
      set status = excluded.status, updated_at = now()
      -- An old "still processing" must not undo a finished refund.
      where refunds.status <> 'succeeded' and excluded.status <> 'pending';

  select id into v_purchase from public.purchases
    where provider = p_provider and provider_payment_id = p_payment_id;
  if v_purchase is null then
    v_result := 'recorded';
  else
    v_result := public.settle_refunds(v_purchase);
  end if;
  update public.webhook_events set result = v_result
    where provider = p_provider and event_id = p_event_id;
  return v_result;
end;
$$;

-- Closes an open purchase. One that was paid stays paid.
create function public.cancel_purchase(p_purchase uuid)
returns text language plpgsql set search_path = '' as $$
declare
  v_status text;
begin
  update public.purchases set status = 'cancelled', updated_at = now()
    where id = p_purchase and status in ('pending', 'failed');
  select status into v_status from public.purchases where id = p_purchase;
  return v_status;
end;
$$;

-- Reads a purchase for its owner, and says whether it is time to ask the
-- gateway again, so a screen that keeps polling can't flood it.
create function public.look_at_purchase(p_user uuid, p_purchase uuid)
returns jsonb language plpgsql set search_path = '' as $$
declare
  v_row public.purchases;
  v_due boolean;
begin
  select * into v_row from public.purchases
    where id = p_purchase and user_id = p_user for update;
  if not found then return null; end if;
  v_due := v_row.last_checked_at is null or v_row.last_checked_at < now() - interval '4 seconds';
  if v_due then
    update public.purchases set last_checked_at = now() where id = v_row.id;
  end if;
  return jsonb_build_object('id', v_row.id, 'status', v_row.status, 'provider', v_row.provider,
    'checkout_id', v_row.provider_checkout_id, 'due', v_due);
end;
$$;

-- A new code replaces the old one.
create function public.issue_recovery_code(p_user uuid, p_entitlement text, p_code_hash text)
returns boolean language plpgsql set search_path = '' as $$
declare
  v_entitlement uuid;
begin
  select e.id into v_entitlement from public.entitlement_users eu
    join public.entitlements e on e.id = eu.entitlement_id
    where eu.user_id = p_user and e.identifier = p_entitlement and e.status = 'active'
    order by e.created_at limit 1;
  if v_entitlement is null then return false; end if;
  insert into public.recovery_codes (entitlement_id, code_hash) values (v_entitlement, p_code_hash)
    on conflict (entitlement_id) do update set code_hash = excluded.code_hash, created_at = now();
  return true;
end;
$$;

-- 'ok', 'wrong', 'refunded', or 'slow' after 5 wrong tries from one phone or
-- 30 from one network in an hour.
create function public.redeem_recovery_code(p_user uuid, p_code_hash text, p_ip_hash text)
returns text language plpgsql set search_path = '' as $$
declare
  v_entitlement uuid;
  v_status text;
begin
  perform pg_advisory_xact_lock(hashtextextended('try:' || p_user, 0));
  perform pg_advisory_xact_lock(hashtextextended('try:' || p_ip_hash, 0));
  delete from public.recovery_attempts where at < now() - interval '1 day';

  if (select count(*) from public.recovery_attempts
        where user_id = p_user and not ok and at > now() - interval '1 hour') >= 5
    or (select count(*) from public.recovery_attempts
        where ip_hash = p_ip_hash and not ok and at > now() - interval '1 hour') >= 30 then
    return 'slow';
  end if;

  select e.id, e.status into v_entitlement, v_status from public.recovery_codes c
    join public.entitlements e on e.id = c.entitlement_id
    where c.code_hash = p_code_hash for update of e;
  insert into public.recovery_attempts (user_id, ip_hash, ok)
    values (p_user, p_ip_hash, v_entitlement is not null);
  if v_entitlement is null then return 'wrong'; end if;
  if v_status <> 'active' then return 'refunded'; end if;

  insert into public.entitlement_users (entitlement_id, user_id, via)
    values (v_entitlement, p_user, 'recovery') on conflict do nothing;
  -- Five phones at most. The oldest restored one makes room, never the buyer's.
  delete from public.entitlement_users where (entitlement_id, user_id) in (
    select entitlement_id, user_id from public.entitlement_users
      where entitlement_id = v_entitlement
      order by (via = 'purchase') desc, (user_id = p_user) desc, created_at desc
      offset 5
  );
  return 'ok';
end;
$$;

-- For the owner, in the SQL editor: a buyer who lost both phone and code, and
-- whose payment you found in the gateway's dashboard, gets a new code.
--   select public.support_recovery_code('<reference number>');
create function public.support_recovery_code(p_purchase uuid)
returns text language plpgsql set search_path = '' as $$
declare
  v_entitlement uuid;
  v_bytes bytea := extensions.gen_random_bytes(25);
  v_code text := '';
begin
  select id into v_entitlement from public.entitlements
    where purchase_id = p_purchase and status = 'active';
  if v_entitlement is null then raise exception 'no active unlock for that purchase'; end if;
  for i in 0..24 loop
    v_code := v_code
      || substr('0123456789ABCDEFGHJKMNPQRSTVWXYZ', (get_byte(v_bytes, i) & 31) + 1, 1);
  end loop;
  insert into public.recovery_codes (entitlement_id, code_hash)
    values (v_entitlement, encode(sha256(convert_to(v_code, 'UTF8')), 'hex'))
    on conflict (entitlement_id) do update set code_hash = excluded.code_hash, created_at = now();
  return 'PUNO-' || rtrim(regexp_replace(v_code, '(.{5})', '\1-', 'g'), '-');
end;
$$;

revoke all on function
  public.has_entitlement(uuid, text),
  public.start_purchase(uuid, text, text, integer, text),
  public.attach_checkout(uuid, text, text),
  public.settle_refunds(uuid),
  public.record_payment(text, text, text, text, text, text, integer, text, text),
  public.record_refund(text, text, text, text, text, integer, text, text),
  public.cancel_purchase(uuid),
  public.look_at_purchase(uuid, uuid),
  public.issue_recovery_code(uuid, text, text),
  public.redeem_recovery_code(uuid, text, text),
  public.support_recovery_code(uuid)
  from public, anon, authenticated, service_role;
grant execute on function
  public.has_entitlement(uuid, text),
  public.start_purchase(uuid, text, text, integer, text),
  public.attach_checkout(uuid, text, text),
  public.settle_refunds(uuid),
  public.record_payment(text, text, text, text, text, text, integer, text, text),
  public.record_refund(text, text, text, text, text, integer, text, text),
  public.cancel_purchase(uuid),
  public.look_at_purchase(uuid, uuid),
  public.issue_recovery_code(uuid, text, text),
  public.redeem_recovery_code(uuid, text, text)
  to service_role;
