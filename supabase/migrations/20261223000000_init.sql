-- Amine Ben Naceur portfolio — schema, RLS and storage.
-- Apply in Supabase SQL editor (or `supabase db push`), then run supabase/seed.sql.

-- ───────────── Admins ─────────────
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

-- Security definer so policies can check admin membership without exposing the table.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;

-- ───────────── Site settings (singleton blocks: hero, about, contact, seo …) ─────────────
create table if not exists public.site_settings (
  key text primary key check (key ~ '^[a-z_]{2,40}$'),
  value jsonb not null default '{}'::jsonb check (jsonb_typeof(value) = 'object'),
  updated_at timestamptz not null default now()
);

-- ───────────── Content tables ─────────────
-- Translated fields are jsonb objects keyed by language code: {"en": "...", "ar": "..."}
-- Translated lists are {"en": ["..."], "ar": ["..."]}. Adding French later = adding a "fr" key.
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null default '{}'::jsonb,
  description jsonb not null default '{}'::jsonb,
  bullets jsonb not null default '{}'::jsonb,
  icon text not null default 'Dumbbell',
  image_url text not null default '',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role jsonb not null default '{}'::jsonb,
  company text not null default '',
  location jsonb not null default '{}'::jsonb,
  start_label text not null default '',
  end_label jsonb not null default '{}'::jsonb,
  is_current boolean not null default false,
  responsibilities jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'fitness' check (category in ('fitness', 'additional')),
  title jsonb not null default '{}'::jsonb,
  issuer jsonb not null default '{}'::jsonb,
  recognition jsonb not null default '{}'::jsonb,
  date_label jsonb not null default '{}'::jsonb,
  certificate_no text not null default '',
  details jsonb not null default '{}'::jsonb,
  image_url text not null default '',
  file_url text not null default '',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'preparation' check (category in ('preparation', 'performance', 'health')),
  name jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.personal_skills (
  id uuid primary key default gen_random_uuid(),
  name jsonb not null default '{}'::jsonb,
  icon text not null default 'Flame',
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.languages (
  id uuid primary key default gen_random_uuid(),
  name jsonb not null default '{}'::jsonb,
  native_name text not null default '',
  level jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  media_url text not null default '',
  video_url text not null default '',
  category text not null default 'training'
    check (category in ('training', 'strength', 'functional', 'athletic', 'coaching', 'performance')),
  caption jsonb not null default '{}'::jsonb,
  alt jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (media_url <> '' or video_url <> '')
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('instagram', 'facebook', 'linkedin', 'youtube', 'tiktok', 'x', 'website')),
  url text not null check (url ~ '^https://'),
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text not null default '' check (char_length(phone) <= 40),
  subject text not null default '' check (char_length(subject) <= 200),
  message text not null check (char_length(message) between 10 and 5000),
  is_read boolean not null default false,
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);
create index if not exists contact_messages_state_idx on public.contact_messages (is_archived, is_read);

-- Basic abuse guard: max 5 messages per email per hour, 30 total per 10 minutes.
create or replace function public.contact_rate_limit()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.contact_messages
      where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from public.contact_messages where created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;
  return new;
end; $$;
drop trigger if exists contact_rate_limit on public.contact_messages;
create trigger contact_rate_limit before insert on public.contact_messages
  for each row execute function public.contact_rate_limit();

-- ───────────── Triggers, indexes, RLS for every content table ─────────────
do $$
declare t text;
begin
  foreach t in array array['services','experiences','certifications','skills','personal_skills','languages','gallery_items','social_links'] loop
    execute format('create index if not exists %1$s_pub_sort_idx on public.%1$I (is_published, sort_order)', t);
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read published" on public.%I', t);
    execute format('create policy "public read published" on public.%I for select to anon, authenticated using (is_published or (select public.is_admin()))', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "admin write" on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

drop trigger if exists set_updated_at on public.site_settings;
create trigger set_updated_at before update on public.site_settings for each row execute function public.set_updated_at();
drop trigger if exists set_updated_at on public.contact_messages;
create trigger set_updated_at before update on public.contact_messages for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;
drop policy if exists "public read" on public.site_settings;
create policy "public read" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "admin write" on public.site_settings;
create policy "admin write" on public.site_settings for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;

alter table public.admin_users enable row level security;
drop policy if exists "self read" on public.admin_users;
create policy "self read" on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
grant select on public.admin_users to authenticated;
-- No insert/update/delete policies: admins are added only from the SQL editor (see README).

alter table public.contact_messages enable row level security;
drop policy if exists "anyone can submit" on public.contact_messages;
create policy "anyone can submit" on public.contact_messages for insert to anon, authenticated
  with check (is_read = false and is_archived = false);
drop policy if exists "admin read" on public.contact_messages;
create policy "admin read" on public.contact_messages for select to authenticated using ((select public.is_admin()));
drop policy if exists "admin update" on public.contact_messages;
create policy "admin update" on public.contact_messages for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "admin delete" on public.contact_messages;
create policy "admin delete" on public.contact_messages for delete to authenticated using ((select public.is_admin()));
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

-- ───────────── Storage ─────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true, 52428800,
        array['image/jpeg','image/png','image/webp','image/avif','image/gif','application/pdf','video/mp4','video/webm'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public bucket: files are readable by URL. Listing, upload, update and delete are admin-only.
drop policy if exists "portfolio admin select" on storage.objects;
create policy "portfolio admin select" on storage.objects for select to authenticated
  using (bucket_id = 'portfolio-media' and (select public.is_admin()));
drop policy if exists "portfolio admin insert" on storage.objects;
create policy "portfolio admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-media' and (select public.is_admin()));
drop policy if exists "portfolio admin update" on storage.objects;
create policy "portfolio admin update" on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-media' and (select public.is_admin()))
  with check (bucket_id = 'portfolio-media' and (select public.is_admin()));
drop policy if exists "portfolio admin delete" on storage.objects;
create policy "portfolio admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-media' and (select public.is_admin()));
