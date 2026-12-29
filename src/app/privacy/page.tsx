import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Come vengono usati i dati inviati dal modulo contatti di liaruscica.it.",
  alternates: { canonical: "/privacy" },
};

const h2 = "mt-10 font-display text-2xl font-bold";

export default function Privacy() {
  const email = (
    <a href={`mailto:${profile.contact.email}`} className="underline decoration-blue decoration-2 underline-offset-4">
      {profile.contact.email}
    </a>
  );
  return (
    <>
      <SiteHeader />
      <main id="contenuto" className="bg-light text-stage">
        <div className="mx-auto max-w-2xl px-5 py-14 text-lg leading-relaxed sm:px-8 md:py-20">
          <h1 className="font-display text-5xl font-bold">Privacy</h1>
          <p className="mt-6">Titolare del trattamento è Lia Ruscica. Per qualsiasi richiesta sui tuoi dati scrivi a {email}.</p>

          <h2 className={h2}>Modulo contatti</h2>
          <p className="mt-3">
            Quando invii un messaggio salviamo nome, email e testo. Servono solo a risponderti, su tua richiesta (art. 6, par. 1, lett. b del GDPR).
            Non li usiamo per pubblicità e non li cediamo ad altri. Li conserviamo per il tempo necessario a gestire la richiesta.
          </p>

          <h2 className={h2}>Servizi che usiamo</h2>
          <p className="mt-3">
            Il sito è ospitato da Hostinger, che tratta i dati tecnici di navigazione, come l’indirizzo IP. I messaggi sono conservati su un database
            Supabase.
          </p>

          <h2 className={h2}>Cookie e video</h2>
          <p className="mt-3">
            Questo sito non usa cookie di profilazione né strumenti di statistica. Il video si carica da YouTube o Vimeo solo se premi il pulsante per
            guardarlo: da quel momento valgono le regole del servizio che lo ospita.
          </p>

          <h2 className={h2}>I tuoi diritti</h2>
          <p className="mt-3">
            Puoi chiedere di vedere, correggere o cancellare i tuoi dati, limitarne l’uso od opporti, scrivendo a {email}. Puoi anche presentare reclamo
            al Garante per la protezione dei dati personali.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
