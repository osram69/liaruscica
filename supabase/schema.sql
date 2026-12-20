-- Schema minimo per liaruscica.it. Eseguire nel SQL Editor di Supabase.
-- Tutti gli oggetti del sito di Lia hanno il prefisso lia_ (Postgres li salva in minuscolo).

create table if not exists public.lia_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  venue text not null default '',
  city text not null default '',
  starts_at timestamptz not null,
  url text,
  published boolean not null default true
);

alter table public.lia_events enable row level security;

drop policy if exists "lia_events_public_read" on public.lia_events;
create policy "lia_events_public_read" on public.lia_events
  for select using (published = true);

create table if not exists public.lia_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- RLS attiva e nessuna policy: i messaggi si scrivono solo dal server con la service role key.
alter table public.lia_contact_messages enable row level security;
