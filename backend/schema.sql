-- Zoldyck Family GSM — contact form backend (Supabase / Postgres)
-- Run once in Supabase: SQL Editor → New query → paste → Run.

-- 1) Staff list: only users in this table can read and manage messages.
create table if not exists public.staff (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  name       text,
  created_at timestamptz not null default now()
);
alter table public.staff enable row level security;
-- security-definer helper avoids recursive RLS checks
create or replace function public.is_staff() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff where user_id = auth.uid());
$$;
create policy "staff can see staff" on public.staff for select to authenticated using (public.is_staff());

-- 2) Messages from the website.
create table if not exists public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 1 and 120),
  reply_via    text not null default 'phone' check (reply_via in ('phone','email')),
  phone        text check (phone is null or char_length(phone) between 6 and 30),
  email        text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  shop         text not null default 'any' check (shop in ('any','muzeum','karoly','deak')),
  topic        text not null default 'other' check (topic in ('repair','accessories','sim','buysell','luggage','other')),
  message      text not null check (char_length(message) between 2 and 3000),
  lang         text not null default 'hu' check (lang in ('hu','en')),
  status       text not null default 'new' check (status in ('new','in_progress','done')),
  handled_by   uuid references auth.users(id),
  handled_at   timestamptz,
  -- phone is the main channel: it is always required unless the customer chose e-mail
  constraint contact_channel check (
    (reply_via = 'phone' and phone is not null) or
    (reply_via = 'email' and email is not null)
  )
);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);
create index if not exists contact_messages_status_idx  on public.contact_messages (status);

alter table public.contact_messages enable row level security;

-- Website visitors (anon) may only INSERT new messages, never read them.
create policy "website can submit" on public.contact_messages
  for insert to anon, authenticated
  with check (status = 'new' and handled_by is null and handled_at is null);

-- Staff may read and update.
create policy "staff can read" on public.contact_messages
  for select to authenticated using (public.is_staff());
create policy "staff can update" on public.contact_messages
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

-- Visitors can insert without reading back.
grant insert on public.contact_messages to anon;
grant select, update on public.contact_messages to authenticated;

-- 3) Basic flood protection: max 5 messages per phone/e-mail per 10 minutes.
create or replace function public.contact_rate_limit() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.contact_messages
      where created_at > now() - interval '10 minutes'
        and ((new.phone is not null and phone = new.phone) or (new.email is not null and email = new.email))) >= 5 then
    raise exception 'Too many messages, please call us instead.';
  end if;
  return new;
end $$;
drop trigger if exists contact_rate_limit on public.contact_messages;
create trigger contact_rate_limit before insert on public.contact_messages
  for each row execute function public.contact_rate_limit();

-- 4) After creating a staff login in Authentication → Users, add it here:
-- insert into public.staff (user_id, name) values ('<user-uuid>', 'Shop staff');

-- 5) Live updates in the staff inbox (new messages appear without refreshing).
alter publication supabase_realtime add table public.contact_messages;
