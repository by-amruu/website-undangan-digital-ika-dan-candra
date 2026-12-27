-- =============================================================================
-- Schema & Row Level Security (RLS) untuk Website Undangan Digital Ika & Candra
-- Jalankan script ini di Supabase SQL Editor.
-- =============================================================================

-- Pastikan ekstensi pgcrypto tersedia untuk gen_random_uuid()
create extension if not exists pgcrypto;

-- 1. Tabel wishes
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  attendance text not null check (attendance in ('hadir', 'tidak_hadir')),
  message text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now(),

  -- Constraint panjang teks agar aman dari spam payload besar
  constraint wishes_name_length_check check (
    char_length(btrim(name)) >= 1 and char_length(btrim(name)) <= 100
  ),
  constraint wishes_message_length_check check (
    char_length(btrim(message)) >= 3 and char_length(btrim(message)) <= 500
  )
);

-- Pastikan kolom is_approved tersedia dan default true jika tabel public.wishes sudah ada sebelumnya
alter table public.wishes
  add column if not exists is_approved boolean not null default true;
alter table public.wishes
  alter column is_approved set default true;

-- Index untuk query pagination ucapan yang sudah disetujui dan moderasi admin
create index if not exists idx_wishes_approved_created_at
  on public.wishes (is_approved, created_at desc);

-- 2. Hak akses eksplisit (GRANT) untuk role anon & authenticated
-- RLS di bawah tetap membatasi baris dan kolom yang boleh diakses/diubah
grant usage on schema public to anon, authenticated;
grant select, insert on public.wishes to anon;
grant select, insert, update, delete on public.wishes to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

-- 3. Aktifkan Row Level Security (RLS)
alter table public.wishes enable row level security;

-- Bersihkan policy lama jika script dijalankan ulang
drop policy if exists "Anon can insert unapproved wishes" on public.wishes;
drop policy if exists "Anon can insert approved wishes" on public.wishes;
drop policy if exists "Anon can select approved wishes" on public.wishes;
drop policy if exists "Authenticated admin can select all wishes" on public.wishes;
drop policy if exists "Authenticated admin can update wishes" on public.wishes;
drop policy if exists "Authenticated admin can delete wishes" on public.wishes;

-- 4. Policy untuk publik (anon)
-- Publik hanya boleh INSERT dengan is_approved = true dan panjang teks sesuai batas
-- UPDATE dan DELETE tetap diblokir untuk anon
create policy "Anon can insert approved wishes"
  on public.wishes
  for insert
  to anon
  with check (
    is_approved = true
    and char_length(btrim(name)) between 1 and 100
    and char_length(btrim(message)) between 3 and 500
    and attendance in ('hadir', 'tidak_hadir')
  );

-- Publik hanya boleh SELECT baris yang sudah disetujui (is_approved = true)
create policy "Anon can select approved wishes"
  on public.wishes
  for select
  to anon
  using (is_approved = true);

-- 4. Policy untuk admin terautentikasi (authenticated)
create policy "Authenticated admin can select all wishes"
  on public.wishes
  for select
  to authenticated
  using (true);

create policy "Authenticated admin can update wishes"
  on public.wishes
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated admin can delete wishes"
  on public.wishes
  for delete
  to authenticated
  using (true);
