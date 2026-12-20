import type { EventItem, SplitEvents } from "@/lib/events";

const fmt = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Rome" });

function Row({ e }: { e: EventItem }) {
  const place = [e.venue, e.city].filter(Boolean).join(", ");
  const title = e.url ? (
    <a href={e.url} className="underline decoration-line underline-offset-4 hover:decoration-accent" rel="noopener noreferrer" target="_blank">
      {e.title}
    </a>
  ) : (
    e.title
  );
  return (
    <li className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:gap-6">
      <time dateTime={e.startsAt} className="w-44 shrink-0 text-sm text-muted">{fmt.format(new Date(e.startsAt))}</time>
      <div>
        <p className="text-lg">{title}</p>
        {place && <p className="text-sm text-muted">{place}</p>}
      </div>
    </li>
  );
}

export function EventsSection({ events }: { events: SplitEvents }) {
  const { upcoming, past } = events;
  return (
    <section id="eventi" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14">
      <h2 className="font-display text-3xl">Eventi</h2>
      {upcoming.length > 0 ? (
        <ul className="mt-6">{upcoming.map((e) => <Row key={e.id} e={e} />)}</ul>
      ) : (
        <p className="mt-6 text-muted">Nuove date in arrivo.</p>
      )}
      {past.length > 0 && (
        <details className="mt-8">
          <summary className="cursor-pointer text-sm text-muted hover:text-foreground">Eventi passati</summary>
          <ul className="mt-2">{past.slice(0, 10).map((e) => <Row key={e.id} e={e} />)}</ul>
        </details>
      )}
    </section>
  );
}
