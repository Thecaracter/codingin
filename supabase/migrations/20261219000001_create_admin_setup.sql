-- Kode setup sekali pakai untuk membuat password admin pertama di /admin.
-- Hanya hash scrypt + salt yang disimpan; kode asli tidak pernah disimpan.
-- RLS aktif tanpa policy publik: hanya service role dari server.
create table if not exists public.admin_setup (
  id int primary key default 1 check (id = 1),
  setup_code_hash text,
  salt text,
  expires_at timestamptz,
  used_at timestamptz,
  attempts int not null default 0
);

alter table public.admin_setup enable row level security;
