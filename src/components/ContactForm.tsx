"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const err = state.errors ?? {};

  if (state.status === "ok") {
    return <p role="status" className="rounded-sm border border-line p-6 text-lg">Grazie, il messaggio è stato inviato. Ti risponderò al più presto.</p>;
  }

  const field = "mt-1 w-full rounded-sm border border-line bg-[#151517] px-4 py-3 text-foreground focus:border-accent focus:outline-none";
  return (
    <form action={action} className="grid max-w-xl gap-5" noValidate>
      <label className="block text-sm text-muted">
        Nome
        <input name="name" type="text" autoComplete="name" required className={field} aria-invalid={!!err.name} />
        {err.name && <span className="mt-1 block text-sm text-accent">{err.name}</span>}
      </label>
      <label className="block text-sm text-muted">
        Email
        <input name="email" type="email" autoComplete="email" required className={field} aria-invalid={!!err.email} />
        {err.email && <span className="mt-1 block text-sm text-accent">{err.email}</span>}
      </label>
      <label className="block text-sm text-muted">
        Messaggio
        <textarea name="message" rows={5} required className={field} aria-invalid={!!err.message} />
        {err.message && <span className="mt-1 block text-sm text-accent">{err.message}</span>}
      </label>
      {/* Campo trappola per i bot: nascosto alle persone. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Sito web
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {err.form && <p role="alert" className="text-accent">{err.form}</p>}
      <button type="submit" disabled={pending} className="justify-self-start rounded-full bg-accent px-6 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60">
        {pending ? "Invio…" : "Invia messaggio"}
      </button>
    </form>
  );
}
