-- Schema per liaruscica.it. Eseguire nel SQL Editor di Supabase.
-- Si può rieseguire senza perdere dati: non cancella né tabelle né righe.
-- Tocca solo oggetti con prefisso lia_.

create table if not exists public.lia_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  venue text not null default '',
  city text not null default '',
  starts_at timestamptz not null,
  url text,
  published boolean not null default true
);

create table if not exists public.lia_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Il sito usa solo la chiave pubblica, quindi i permessi sono decisi qui.
alter table public.lia_events enable row level security;
alter table public.lia_contact_messages enable row level security;

revoke all on public.lia_events from anon, authenticated;
revoke all on public.lia_contact_messages from anon, authenticated;

-- Eventi: chiunque legge quelli pubblicati, nessuno li modifica dal sito.
grant select on public.lia_events to anon;
drop policy if exists "lia_events_public_read" on public.lia_events;
create policy "lia_events_public_read" on public.lia_events
  for select to anon using (published = true);

-- Messaggi: il sito può solo aggiungerne, entro limiti di lunghezza. Non può rileggerli.
grant insert (name, email, message) on public.lia_contact_messages to anon;
drop policy if exists "lia_contact_messages_public_insert" on public.lia_contact_messages;
create policy "lia_contact_messages_public_insert" on public.lia_contact_messages
  for insert to anon with check (
    char_length(name) between 2 and 100
    and char_length(email) between 5 and 254
    and char_length(message) between 10 and 2000
  );
