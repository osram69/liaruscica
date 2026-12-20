import { embedUrl } from "@/lib/embed";

export function Showreel({ url = process.env.NEXT_PUBLIC_SHOWREEL_URL }: { url?: string }) {
  const src = embedUrl(url);
  return (
    <section id="showreel" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
      <h2 className="font-display text-3xl">Showreel</h2>
      <div className="mt-6 aspect-video w-full overflow-hidden rounded-sm border border-line bg-[#151517]">
        {src ? (
          <iframe
            src={src}
            title="Showreel di Lia Ruscica"
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">Showreel in arrivo</div>
        )}
      </div>
    </section>
  );
}
