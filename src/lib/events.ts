import { getPublicClient } from "./supabase";

export type EventItem = {
  id: string;
  title: string;
  venue: string;
  city: string;
  startsAt: string;
  url: string | null;
};

export type SplitEvents = { upcoming: EventItem[]; past: EventItem[] };

const time = (e: EventItem) => new Date(e.startsAt).getTime();

export function splitEvents(events: EventItem[], now: Date): SplitEvents {
  const upcoming = events.filter((e) => time(e) >= now.getTime()).sort((a, b) => time(a) - time(b));
  const past = events.filter((e) => time(e) < now.getTime()).sort((a, b) => time(b) - time(a));
  return { upcoming, past };
}

type EventRow = {
  id: string;
  title: string;
  venue: string | null;
  city: string | null;
  starts_at: string;
  url: string | null;
};

export async function getEvents(now: Date = new Date()): Promise<SplitEvents> {
  const empty: SplitEvents = { upcoming: [], past: [] };
  try {
    const client = getPublicClient();
    if (!client) return empty;
    const { data, error } = await client.from("lia_events").select("*").eq("published", true);
    if (error || !data) return empty;
    const items = (data as EventRow[]).map((r) => ({
      id: r.id,
      title: r.title,
      venue: r.venue ?? "",
      city: r.city ?? "",
      startsAt: r.starts_at,
      url: r.url,
    }));
    return splitEvents(items, now);
  } catch {
    return empty;
  }
}
