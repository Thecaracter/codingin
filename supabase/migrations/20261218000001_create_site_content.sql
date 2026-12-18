-- Konten website coding.in yang bisa diedit dari dashboard admin (/admin)
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- RLS aktif tanpa policy publik: hanya service role (server website) yang bisa baca/tulis.
alter table public.site_content enable row level security;
