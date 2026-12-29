import Image from "next/image";
import { photos } from "@/content/photos";

export function Hero({ hasVideo }: { hasVideo: boolean }) {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden lg:h-[min(calc(100svh-3.75rem),70vw,60rem)] lg:min-h-[36rem]">
      {/* Il nero della foto continua in quello della pagina. */}
      <div className="relative mx-auto aspect-[2/3] h-[62svh] max-w-full lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          preload
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-contain object-bottom"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-stage to-transparent" />
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-1/6 w-1/3 bg-gradient-to-r from-stage to-transparent" />
        <div aria-hidden="true" className="absolute bottom-0 right-0 h-1/6 w-1/4 bg-gradient-to-l from-stage to-transparent" />
      </div>
      <div className="relative -mt-14 px-5 pb-16 sm:px-8 lg:mt-0 lg:flex lg:h-full lg:w-[62%] lg:flex-col lg:justify-center lg:pb-0">
        <h1 className="font-display text-[clamp(4.25rem,11.5vw,10.5rem)] font-bold leading-[0.86] tracking-[-0.02em]">
          Lia
          <br />
          Ruscica
        </h1>
        <p className="mt-7 max-w-md text-xl leading-snug sm:text-2xl">
          Coreografa e insegnante di classico spagnolo e flamenco, dal teatro musicale alla sala danza.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href="#contatti" className="bg-blue px-7 py-4 font-semibold text-stage transition-colors hover:bg-light">
            Invita Lia
          </a>
          {hasVideo && (
            <a href="#video" className="py-2 font-semibold underline decoration-blue decoration-2 underline-offset-8 hover:decoration-light">
              Guardala in scena
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
