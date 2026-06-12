-- ============================================================
-- ABRAHAM ESTATES — Supabase schema
-- Run this once in: Supabase Dashboard -> SQL Editor -> New query
--
-- !! BEFORE RUNNING: scroll to the bottom and replace
--    YOUR_GOOGLE_EMAIL_HERE with the Gmail address David will
--    use to log in. Only emails in the "admins" table can edit
--    the site.
-- ============================================================

-- ---------- TABLES ----------

-- Who is allowed to use the admin portal
create table public.admins (
  email text primary key
);

-- David's bio / contact info (single row, id = 1)
create table public.agent_profile (
  id int primary key default 1 check (id = 1),
  name text not null default 'David Abraham',
  title text not null default 'Realtor · Trinidad & Tobago',
  bio text not null default '',
  photo_url text,
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  instagram text,
  facebook text
);

-- Property listings
create table public.properties (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  description text not null default '',
  status text not null check (status in ('sale', 'rent')),
  price numeric not null default 0,
  currency text not null default 'TTD' check (currency in ('TTD', 'USD')),
  location text not null default '',
  borough text not null default '',
  bedrooms int not null default 0,
  bathrooms int not null default 0,
  sqft int,
  images text[] not null default '{}',
  tags text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true
);

-- NOTE: if you already ran an earlier version of this file without
-- the tags/borough columns, just run these lines instead of the whole file:
-- alter table public.properties add column if not exists tags text[] not null default '{}';
-- alter table public.properties add column if not exists borough text not null default '';

-- Messages from the website contact forms
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  property_id uuid references public.properties (id) on delete set null,
  read boolean not null default false
);

-- ---------- HELPER ----------

-- True when the signed-in user's email is in the admins table
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where email = (auth.jwt() ->> 'email')
  );
$$;

-- ---------- ROW LEVEL SECURITY ----------

alter table public.admins enable row level security;
alter table public.agent_profile enable row level security;
alter table public.properties enable row level security;
alter table public.inquiries enable row level security;

-- admins: a signed-in user may check only their own row
create policy "read own admin row"
  on public.admins for select
  to authenticated
  using (email = (auth.jwt() ->> 'email'));

-- agent_profile: everyone can read; only admins can write
create policy "profile is public"
  on public.agent_profile for select
  using (true);

create policy "admins insert profile"
  on public.agent_profile for insert
  to authenticated
  with check (public.is_admin());

create policy "admins update profile"
  on public.agent_profile for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- properties: public sees published; admins see and manage all
create policy "published properties are public"
  on public.properties for select
  using (published = true or public.is_admin());

create policy "admins insert properties"
  on public.properties for insert
  to authenticated
  with check (public.is_admin());

create policy "admins update properties"
  on public.properties for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins delete properties"
  on public.properties for delete
  to authenticated
  using (public.is_admin());

-- inquiries: anyone may submit; only admins may read/manage
create policy "anyone can submit an inquiry"
  on public.inquiries for insert
  to anon, authenticated
  with check (true);

create policy "admins read inquiries"
  on public.inquiries for select
  to authenticated
  using (public.is_admin());

create policy "admins update inquiries"
  on public.inquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins delete inquiries"
  on public.inquiries for delete
  to authenticated
  using (public.is_admin());

-- ---------- STORAGE (property photos) ----------

insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do nothing;

create policy "property images are public"
  on storage.objects for select
  using (bucket_id = 'property-images');

create policy "admins upload property images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'property-images' and public.is_admin());

create policy "admins update property images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'property-images' and public.is_admin());

create policy "admins delete property images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'property-images' and public.is_admin());

-- ---------- SEED DATA ----------

-- Starter profile (edit it later from the admin portal)
insert into public.agent_profile (id, name, title, bio, phone, whatsapp, email)
values (
  1,
  'David Abraham',
  'Realtor · Trinidad & Tobago',
  'With experience in the Trinidad and Tobago property market, David Abraham helps families and professionals buy, rent, and sell with confidence.' || E'\n\n' ||
  'David believes finding a home should feel exciting, not stressful. He works closely with each client to understand exactly what they need.',
  '+1 (868) 709-2314',
  '18687092314',
  ''
)
on conflict (id) do nothing;

-- ============================================================
-- !! IMPORTANT: replace with the Google email David will use
-- to sign in. You can add more than one admin if needed:
--   insert into public.admins (email) values ('a@x.com'), ('b@y.com');
-- ============================================================
insert into public.admins (email)
values ('YOUR_GOOGLE_EMAIL_HERE');
