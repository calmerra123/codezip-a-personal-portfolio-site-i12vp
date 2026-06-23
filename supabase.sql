create extension if not exists pgcrypto;

create table if not exists public.app_rxjxy0_broadcast_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text,
  email text not null unique,
  message text
);

alter table public.app_rxjxy0_broadcast_signups enable row level security;

drop policy if exists "app_rxjxy0_broadcast_signups_insert" on public.app_rxjxy0_broadcast_signups;
create policy "app_rxjxy0_broadcast_signups_insert" on public.app_rxjxy0_broadcast_signups
for insert to anon, authenticated
with check (true);

drop policy if exists "app_rxjxy0_broadcast_signups_admin_read" on public.app_rxjxy0_broadcast_signups;
create policy "app_rxjxy0_broadcast_signups_admin_read" on public.app_rxjxy0_broadcast_signups
for select to authenticated
using (auth.email() = 'grossavi85@gmail.com');
