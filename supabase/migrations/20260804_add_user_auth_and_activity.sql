-- Adds end-user accounts (on top of Supabase Auth) and lightweight per-user
-- activity tracking for the public profile page. Does not touch any existing
-- table. Run this once in the Supabase SQL editor, the same way
-- 20260801_add_english_localization.sql was applied.

-- ------------------------------------------------------------------
-- profiles — only what the app is allowed to store beyond auth.users'
-- own email/password: full name and date of birth.
-- ------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  date_of_birth date,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-creates a profiles row from the signUp() metadata the moment a new
-- auth.users row appears — works regardless of whether email confirmation
-- is required before a session is issued, and needs no service-role key
-- since triggers run with elevated Postgres privilege by definition. This is
-- Supabase's own documented "new user" pattern.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, date_of_birth)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'date_of_birth', '')::date
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------------
-- Activity tracking — one row per (user, content) the first time it's
-- viewed/read/watched; unique constraint makes repeat visits a no-op upsert
-- instead of growing without bound.
-- ------------------------------------------------------------------
create table if not exists public.legend_views (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  legend_id uuid not null references public.legends (id) on delete cascade,
  viewed_at timestamptz not null default now(),
  unique (user_id, legend_id)
);

create table if not exists public.chapter_reads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  chapter_id uuid not null references public.story_chapters (id) on delete cascade,
  read_at timestamptz not null default now(),
  unique (user_id, chapter_id)
);

create table if not exists public.video_watches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  video_id uuid not null references public.legend_videos (id) on delete cascade,
  watched_at timestamptz not null default now(),
  unique (user_id, video_id)
);

alter table public.legend_views enable row level security;
alter table public.chapter_reads enable row level security;
alter table public.video_watches enable row level security;

create policy "Users can view own legend views"
  on public.legend_views for select using (auth.uid() = user_id);
create policy "Users can log own legend views"
  on public.legend_views for insert with check (auth.uid() = user_id);

create policy "Users can view own chapter reads"
  on public.chapter_reads for select using (auth.uid() = user_id);
create policy "Users can log own chapter reads"
  on public.chapter_reads for insert with check (auth.uid() = user_id);

create policy "Users can view own video watches"
  on public.video_watches for select using (auth.uid() = user_id);
create policy "Users can log own video watches"
  on public.video_watches for insert with check (auth.uid() = user_id);

create index if not exists legend_views_user_idx on public.legend_views (user_id, viewed_at desc);
create index if not exists chapter_reads_user_idx on public.chapter_reads (user_id, read_at desc);
create index if not exists video_watches_user_idx on public.video_watches (user_id, watched_at desc);
