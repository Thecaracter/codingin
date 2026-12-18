-- Pengaturan admin coding.in: hash password dashboard (scrypt + salt).
-- Satu baris saja (id=1). RLS aktif tanpa policy publik: hanya service role
-- dari server yang bisa membaca/menulis. Password asli tidak pernah disimpan.
create table if not exists public.admin_settings (
  id int primary key default 1 check (id = 1),
  password_hash text,
  salt text,
  updated_at timestamptz not null default now()
);

alter table public.admin_settings enable row level security;
