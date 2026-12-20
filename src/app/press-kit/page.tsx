import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { photos } from "@/content/photos";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Press kit – Lia Ruscica",
  description:
    "Press kit di Lia Ruscica: biografia, crediti, showreel e contatti per organizzatori, giurie e scuole.",
};

const PRESS_KIT_PDF = "/press-kit/lia-ruscica-press-kit.pdf";

export default function PressKit() {
  const showreel = process.env.NEXT_PUBLIC_SHOWREEL_URL;
  return (
    <>
      <div className="print:hidden"><SiteHeader /></div>
      <main className="mx-auto max-w-3xl px-5 py-12 print:max-w-none print:bg-white print:px-0 print:py-0 print:text-black">
        <p className="text-sm uppercase tracking-[0.25em] text-muted print:text-neutral-600">Press kit</p>
        <h1 className="mt-3 font-display text-5xl print:text-4xl">{profile.name}</h1>
        <p className="mt-3 text-xl print:text-lg">{profile.positioning}</p>
        <p className="mt-1 text-muted print:text-neutral-600">{profile.tagline} · Peparini Academy</p>

        <a
          href={PRESS_KIT_PDF}
          download
          className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-white hover:opacity-90 print:hidden"
        >
          Scarica il PDF
        </a>

        {photos.gallery.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 print:mt-6 print:grid-cols-5 print:gap-2">
            {photos.gallery.map((p) => (
              <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} className="aspect-[3/4] w-full object-cover" />
            ))}
          </div>
        )}

        <section className="mt-12 print:mt-6">
          <h2 className="font-display text-2xl">In breve</h2>
          <p className="mt-3 leading-relaxed">{profile.bioShort}</p>
        </section>

        <section className="mt-10 print:mt-5">
          <h2 className="font-display text-2xl">Biografia</h2>
          {profile.bioLong.map((p) => (
            <p key={p.slice(0, 24)} className="mt-3 leading-relaxed">{p}</p>
          ))}
        </section>

        <section className="mt-10 print:mt-5 print:break-inside-avoid">
          <h2 className="font-display text-2xl">Crediti</h2>
          <ul className="mt-3">
            {profile.credits.map((c) => (
              <li key={c.year + c.text.slice(0, 12)} className="flex gap-5 border-b border-line py-3 print:border-neutral-300 print:py-1.5">
                <span className="w-12 shrink-0 text-muted print:text-neutral-600">{c.year}</span>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 print:mt-5 print:break-inside-avoid">
          <h2 className="font-display text-2xl">Contatti</h2>
          <ul className="mt-3 space-y-1 [overflow-wrap:anywhere]">
            <li>Email: <a href={`mailto:${profile.contact.email}`} className="underline">{profile.contact.email}</a></li>
            <li>Instagram: <a href={profile.contact.instagram} className="underline">{profile.contact.instagram}</a></li>
            <li>Facebook: <a href={profile.contact.facebook} className="underline">{profile.contact.facebook}</a></li>
            {showreel && <li>Showreel: <a href={showreel} className="underline">{showreel}</a></li>}
          </ul>
        </section>
      </main>
      <div className="print:hidden"><SiteFooter /></div>
    </>
  );
}
