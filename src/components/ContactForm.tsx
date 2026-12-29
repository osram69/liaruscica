"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };
const input =
  "mt-2 w-full border-2 border-stage bg-light px-4 py-3 text-lg text-stage focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-stage";

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? (
    <span id={id} className="mt-2 block bg-wine px-3 py-2 text-base font-medium text-light">
      {text}
    </span>
  ) : null;
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const err = state.errors ?? {};
  const old = state.values ?? {};

  if (state.status === "ok") {
    return (
      <p role="status" className="bg-stage p-8 font-display text-2xl leading-snug text-light">
        Messaggio inviato, grazie. Lia ti risponderà via email.
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-6" noValidate>
      <label className="block font-semibold">
        Nome
        <input name="name" type="text" autoComplete="name" required maxLength={100} defaultValue={old.name} className={input} aria-invalid={!!err.name} aria-describedby={err.name ? "err-name" : undefined} />
        <FieldError id="err-name" text={err.name} />
      </label>
      <label className="block font-semibold">
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={old.email} className={input} aria-invalid={!!err.email} aria-describedby={err.email ? "err-email" : undefined} />
        <FieldError id="err-email" text={err.email} />
      </label>
      <label className="block font-semibold">
        Di cosa hai bisogno?
        <span className="block font-normal">Luogo, periodo e livello degli allievi aiutano a risponderti meglio.</span>
        <textarea name="message" rows={5} required maxLength={2000} defaultValue={old.message} className={input} aria-invalid={!!err.message} aria-describedby={err.message ? "err-message" : undefined} />
        <FieldError id="err-message" text={err.message} />
      </label>
      {/* Campo trappola per i bot: nascosto alle persone. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label>
          Sito web
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {err.form && (
        <p role="alert" className="bg-wine px-4 py-3 font-medium text-light">
          {err.form}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={pending} className="bg-stage px-7 py-4 font-semibold text-light transition-colors hover:bg-wine disabled:opacity-60">
          {pending ? "Invio in corso…" : "Invia il messaggio"}
        </button>
        <Link href="/privacy" className="underline underline-offset-4">
          Come usiamo i tuoi dati
        </Link>
      </div>
    </form>
  );
}
