import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";
import { profile } from "@/content/profile";

export function Career() {
  return (
    <section id="percorso" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-20 sm:px-8 md:py-28">
      <div className="grid gap-12 md:grid-cols-[5fr_7fr] md:gap-16">
        <div>
          <div className="relative aspect-[3/4] md:sticky md:top-24">
            <Image
              src={photos.percorso.src}
              alt={photos.percorso.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Da Torino a Siviglia, e ritorno.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">{profile.bioShort}</p>

          <h3 className="mt-12 text-lg font-semibold text-blue">Ha lavorato con</h3>
          <ul className="mt-4 space-y-2 font-display text-xl sm:text-2xl">
            {profile.collaborations.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h3 className="mt-12 text-lg font-semibold text-blue">Tappe</h3>
          <ol className="mt-3">
            {[...profile.credits].reverse().map((c) => (
              <li key={c.year} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-line py-4 leading-relaxed">
                <span className="tabular-nums text-muted">{c.year}</span>
                <span>{c.text}</span>
              </li>
            ))}
          </ol>
          <Link
            href="/press-kit"
            className="mt-8 inline-block py-2 font-semibold underline decoration-blue decoration-2 underline-offset-8 hover:decoration-light"
          >
            Biografia completa, foto e PDF nel press kit
          </Link>
        </div>
      </div>
    </section>
  );
}
