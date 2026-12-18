-- Tabel leads dari form website coding.in
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  whatsapp text not null,
  need text not null,
  story text not null,
  source text not null default 'website-codingin',
  status text not null default 'baru'
    check (status in ('baru', 'dihubungi', 'penawaran', 'deal', 'batal'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

-- RLS aktif tanpa policy publik: hanya service role (server website) yang bisa menulis,
-- dan hanya pemilik proyek yang bisa membaca lewat dashboard.
alter table public.leads enable row level security;
