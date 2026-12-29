"use client";

import Image from "next/image";
import { useState } from "react";
import { photos } from "@/content/photos";

/** Il lettore YouTube/Vimeo si carica solo al clic: pagina più veloce e nessun tracciamento prima. */
export function Video({ src }: { src: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="video" aria-label="Video" className="mx-auto max-w-7xl scroll-mt-16 sm:px-8">
      <div className="relative aspect-[4/3] overflow-hidden bg-black sm:aspect-video">
        {playing ? (
          <iframe
            src={`${src}?autoplay=1`}
            title="Lia Ruscica in scena"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group block h-full w-full text-left">
            <Image src={photos.video.src} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-top" />
            <span className="absolute bottom-0 left-0 flex items-center gap-4 bg-blue px-6 py-5 text-lg font-semibold text-stage transition-colors group-hover:bg-light sm:text-xl">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor">
                <path d="M4 2l13 8-13 8z" />
              </svg>
              Guarda Lia in scena
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
