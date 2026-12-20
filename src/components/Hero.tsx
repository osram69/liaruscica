import Image from "next/image";
import { profile } from "@/content/profile";
import { photos } from "@/content/photos";

export function Hero() {
  const hero = photos.hero;
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-24">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-muted">{profile.tagline}</p>
        <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">{profile.name}</h1>
        <div className="mt-5 h-px w-16 bg-accent" />
        <p className="mt-6 max-w-md text-xl text-foreground/90">{profile.positioning}</p>
        <p className="mt-3 max-w-md text-muted">Docente alla Peparini Academy. Stage, coreografie, giurie e collaborazioni.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#showreel" className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white hover:opacity-90">
            Guarda lo showreel
          </a>
          <a href="#contatti" className="rounded-full border border-line px-6 py-3 text-sm font-medium hover:border-foreground">
            Scrivimi
          </a>
        </div>
      </div>
      <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-sm bg-[#151517]">
        {hero ? (
          <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
        ) : (
          <Image src="/placeholder-hero.svg" alt="Foto in arrivo" fill priority className="object-cover" />
        )}
      </div>
    </section>
  );
}
