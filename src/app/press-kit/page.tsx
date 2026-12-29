import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { photos } from "@/content/photos";
import { profile } from "@/content/profile";
import { embedUrl } from "@/lib/embed";

export const metadata: Metadata = {
  title: "Press kit",
  description: "Biografia breve e completa, crediti, foto da scaricare e contatti di Lia Ruscica, coreografa e insegnante di danza spagnola.",
  alternates: { canonical: "/press-kit" },
};

const PDF = "/press-kit/lia-ruscica-press-kit.pdf";
const h2 = "font-display text-3xl font-bold print:text-xl";
const row = "grid gap-4 border-t border-stage/25 py-10 md:grid-cols-[4fr_8fr] md:gap-10 print:grid-cols-[3.4cm_1fr] print:gap-4 print:py-3";
const link = "underline decoration-blue decoration-2 underline-offset-4";

export default function PressKit() {
  const video = process.env.NEXT_PUBLIC_SHOWREEL_URL;
  const { email, instagram, facebook } = profile.contact;
  return (
    <>
      <SiteHeader />
      <main id="contenuto" className="bg-light text-stage print:bg-white print:text-[10pt]">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 md:py-20 print:max-w-none print:p-0">
          <h1 className="font-display text-6xl font-bold leading-[0.9] sm:text-8xl print:text-5xl">{profile.name}</h1>
          <p className="mt-5 text-xl print:mt-2 print:text-base">
            {profile.tagline}. {profile.positioning}.
          </p>
          <a href={PDF} download className="mt-8 inline-block bg-stage px-7 py-4 font-semibold text-light transition-colors hover:bg-wine print:hidden">
            Scarica il press kit in PDF
          </a>

          <section id="foto" className="mt-14 scroll-mt-20 print:mt-4">
            <h2 className="sr-only">Foto</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 print:grid-cols-6 print:gap-1.5">
              {photos.gallery.map((p) => (
                <li key={p.src}>
                  <a href={p.src} download className="group block">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      loading="eager"
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 33vw, 50vw"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                    <span className="mt-2 block text-sm underline-offset-4 group-hover:underline print:hidden">Scarica la foto</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-14 print:mt-4">
            <section className={row}>
              <h2 className={h2}>In breve</h2>
              <p className="text-lg leading-relaxed print:text-[10pt] print:leading-normal">{profile.bioShort}</p>
            </section>

            <section className={row}>
              <h2 className={h2}>Biografia</h2>
              <div className="space-y-4 text-lg leading-relaxed print:space-y-1.5 print:text-[10pt] print:leading-normal">
                {profile.bioLong.map((t) => (
                  <p key={t.slice(0, 24)}>{t}</p>
                ))}
              </div>
            </section>

            <section className={row}>
              <h2 className={h2}>Tappe</h2>
              <ol className="space-y-3 print:space-y-1">
                {profile.credits.map((c) => (
                  <li key={c.year} className="grid grid-cols-[3.5rem_1fr] gap-3 leading-relaxed print:break-inside-avoid print:leading-normal">
                    <span className="font-semibold tabular-nums">{c.year}</span>
                    <span>{c.text}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className={`${row} print:break-inside-avoid`}>
              <h2 className={h2}>Contatti</h2>
              <ul className="space-y-2 text-lg [overflow-wrap:anywhere] print:space-y-0.5 print:text-[10pt]">
                <li>
                  <a href={`mailto:${email}`} className={link}>{email}</a>
                </li>
                <li>
                  Instagram: <a href={instagram} className={link}>@liaruscica</a>
                </li>
                <li>
                  Facebook: <a href={facebook} className={link}>lia.ruscica</a>
                </li>
                {embedUrl(video) && (
                  <li>
                    Video: <a href={video} className={link}>{video}</a>
                  </li>
                )}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
