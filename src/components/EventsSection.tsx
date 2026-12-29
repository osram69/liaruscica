import type { EventItem, SplitEvents } from "@/lib/events";

const fmt = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Rome" });

function Row({ e }: { e: EventItem }) {
  const place = [e.venue, e.city].filter(Boolean).join(", ");
  const safeUrl = e.url && /^https?:\/\//.test(e.url) ? e.url : null;
  return (
    <li className="grid gap-1 border-t border-line py-6 md:grid-cols-[5fr_7fr] md:gap-8">
      <time dateTime={e.startsAt} className="text-lg text-muted">
        {fmt.format(new Date(e.startsAt))}
      </time>
      <div>
        <h3 className="font-display text-2xl font-bold">
          {safeUrl ? (
            <a href={safeUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-blue decoration-2 underline-offset-4 hover:decoration-light">
              {e.title}
            </a>
          ) : (
            e.title
          )}
        </h3>
        {place && <p className="mt-1 text-lg">{place}</p>}
      </div>
    </li>
  );
}

export function EventsSection({ events }: { events: SplitEvents }) {
  const { upcoming, past } = events;
  return (
    <section id="eventi" className="mx-auto max-w-7xl scroll-mt-16 px-5 pb-20 sm:px-8 md:pb-28">
      <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Prossime date</h2>
      {upcoming.length > 0 ? (
        <ul className="mt-10">{upcoming.map((e) => <Row key={e.id} e={e} />)}</ul>
      ) : (
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          Al momento non ci sono date aperte al pubblico.{" "}
          <a href="#contatti" className="font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:decoration-light">
            Organizzane una nella tua scuola
          </a>
          .
        </p>
      )}
      {past.length > 0 && (
        <details className="mt-8">
          <summary className="cursor-pointer py-2 font-semibold">Date passate</summary>
          <ul className="mt-4">{past.slice(0, 10).map((e) => <Row key={e.id} e={e} />)}</ul>
        </details>
      )}
    </section>
  );
}
