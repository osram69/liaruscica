import Image from "next/image";
import { photos } from "@/content/photos";
import { profile } from "@/content/profile";

const images = [photos.classico, photos.flamenco];

export function Disciplines() {
  return (
    <section aria-label="Classico spagnolo e flamenco" className="mx-auto grid max-w-7xl gap-14 px-5 pt-20 sm:px-8 md:grid-cols-2 md:gap-8 md:pt-28">
      {profile.disciplines.map((d, i) => (
        <article key={d.title}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={images[i].src} alt={images[i].alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <h2 className="mt-7 font-display text-3xl font-bold sm:text-4xl">{d.title}</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">{d.text}</p>
        </article>
      ))}
    </section>
  );
}
