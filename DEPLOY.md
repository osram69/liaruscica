# Come mettere online il sito (GitHub → Hostinger, con Supabase)

Questa guida è per Patrick. L'agente non crea account né fa `git push`: i passaggi con ✋ li fai tu.

## 1. Supabase
1. ✋ Crea un progetto su supabase.com (regione UE).
2. Apri **SQL Editor**, incolla il contenuto di `supabase/schema.sql` ed eseguilo. Crea le tabelle `lia_events` e `lia_contact_messages` con la sicurezza (RLS) attiva.
3. Da **Connect** o **Project Settings → API Keys** copia il Project URL e la chiave `publishable` (o `anon`). La chiave secret / `service_role` non serve: non metterla in Hostinger.
4. Per aggiungere un evento: **Table Editor → lia_events → Insert row** (`title`, `venue`, `city`, `starts_at`, `url` facoltativo, `published` = true). La home si aggiorna entro 5 minuti.
5. I messaggi del modulo contatti arrivano nella tabella `lia_contact_messages`.

## 2. Variabili d'ambiente
Copia `.env.example` in `.env.local` (solo per provare in locale) e compila:

| Variabile | Contenuto |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | chiave `publishable` (o `anon`) |
| `NEXT_PUBLIC_SHOWREEL_URL` | link HTTPS YouTube o Vimeo dello showreel |
| `NEXT_PUBLIC_SITE_URL` | `https://liaruscica.it` |

Prova in locale: `npm install`, poi `npm run dev` (http://localhost:3000).

## 3. GitHub
1. ✋ Crea un repository **privato** su GitHub.
2. ✋ Dalla cartella `liaruscica-web`:
   ```powershell
   git remote add origin https://github.com/<utente>/<repo>.git
   git push -u origin feature/bozza-sito
   ```
3. La CI (`.github/workflows/ci.yml`) esegue test e build a ogni push.

## 4. Hostinger
1. ✋ Verifica che il tuo piano supporti **applicazioni Node.js** (di solito Business/Cloud o VPS; l'hosting condiviso base no).
2. ✋ Nel pannello Hostinger crea una **Node.js Web App** e collega il repository GitHub.
3. Impostazioni: framework Next.js, build `npm run build`, **Node 22** (con Node 24 il build su Hostinger può fallire). Dopo ogni modifica alle variabili `NEXT_PUBLIC_` rifai il deploy.
4. ✋ Inserisci le variabili d'ambiente della tabella sopra nel pannello (non nel repository).
5. Prova il sito sul dominio temporaneo che Hostinger fornisce.

## 5. Passaggio del dominio liaruscica.it
Fallo solo a lavoro finito, con foto e showreel veri. Il vecchio sito WordPress resta attivo fino a quel momento.
- Le vecchie pagine (`/curriculum`, `/galleria`, `/eventi`, `/contatti`) vengono reindirizzate in modo permanente alle nuove (vedi `src/redirects.ts`), per non perdere il posizionamento su Google.
- Prima del cambio, fai un backup del WordPress.

## 6. Press kit PDF
Dopo aver cambiato i testi o le foto: `npm run build`, poi `npm run pdf` (serve Microsoft Edge). Il file viene salvato in `public/press-kit/` e il pulsante "Scarica il PDF" lo usa.

## Foto
Le foto del sito sono in `public/photos/` (ridimensionate; gli originali restano in `Materiale Lia\Foto\foto scelte`) e sono elencate in `src/content/photos.ts`. Prima di pubblicare, conferma i diritti del fotografo e le liberatorie delle persone riprese.

## Convenzione dei nomi su Supabase
Tutto ciò che riguarda il sito di Lia ha il prefisso `lia_` (tabelle, e in futuro eventuali bucket o cartelle di Storage). Postgres salva i nomi in minuscolo.

