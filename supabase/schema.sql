-- Run in Supabase SQL editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, specialty text, plan text not null default 'free',
  created_at timestamptz default now()
);
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null, template text not null, transcript text not null,
  content text not null, created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.notes enable row level security;
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "own notes" on public.notes;
create policy "own notes" on public.notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index if not exists notes_user_idx on public.notes(user_id, created_at desc);
