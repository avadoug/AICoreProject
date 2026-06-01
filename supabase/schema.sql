create extension if not exists pgcrypto;

create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text,
  lyrics_or_notes text,
  tags text[] default '{}',
  mp3_url text not null,
  cover_art_url text,
  file_size bigint,
  duration integer,
  play_count integer not null default 0,
  download_count integer not null default 0,
  is_featured boolean not null default false,
  sort_order integer,
  random_seed double precision default random(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.support_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  is_active boolean default true,
  sort_order integer default 0
);

create table if not exists public.track_analytics (
  id uuid primary key default gen_random_uuid(),
  track_id uuid references public.tracks(id) on delete cascade,
  event_type text check (event_type in ('play','download')),
  created_at timestamptz not null default now(),
  user_agent text,
  referrer text
);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists tracks_touch_updated_at on public.tracks;
create trigger tracks_touch_updated_at before update on public.tracks for each row execute function public.touch_updated_at();

create or replace function public.increment_track_play(track_id uuid) returns void language plpgsql security definer as $$
begin update public.tracks set play_count = play_count + 1 where id = track_id; insert into public.track_analytics(track_id,event_type) values(track_id,'play'); end; $$;
create or replace function public.increment_track_download(track_id uuid) returns void language plpgsql security definer as $$
begin update public.tracks set download_count = download_count + 1 where id = track_id; insert into public.track_analytics(track_id,event_type) values(track_id,'download'); end; $$;

alter table public.tracks enable row level security;
alter table public.admin_users enable row level security;
alter table public.support_links enable row level security;
alter table public.track_analytics enable row level security;

create policy "tracks public read" on public.tracks for select using (true);
create policy "support public read" on public.support_links for select using (is_active = true);
create policy "admin users can read self" on public.admin_users for select using (auth.uid() = user_id);
create policy "admins insert tracks" on public.tracks for insert with check (exists (select 1 from public.admin_users where user_id = auth.uid()));
create policy "admins update tracks" on public.tracks for update using (exists (select 1 from public.admin_users where user_id = auth.uid()));
create policy "admins delete tracks" on public.tracks for delete using (exists (select 1 from public.admin_users where user_id = auth.uid()));

insert into storage.buckets (id, name, public) values ('ai-core-mp3', 'ai-core-mp3', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('ai-core-covers', 'ai-core-covers', true) on conflict (id) do nothing;

create policy "public mp3 read" on storage.objects for select using (bucket_id = 'ai-core-mp3');
create policy "public cover read" on storage.objects for select using (bucket_id = 'ai-core-covers');
create policy "admins mp3 upload" on storage.objects for insert with check (bucket_id = 'ai-core-mp3' and exists (select 1 from public.admin_users where user_id = auth.uid()));
create policy "admins cover upload" on storage.objects for insert with check (bucket_id = 'ai-core-covers' and exists (select 1 from public.admin_users where user_id = auth.uid()));
