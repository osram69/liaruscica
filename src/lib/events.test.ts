import { afterEach, describe, expect, it, vi } from "vitest";
import { getEvents, splitEvents, type EventItem } from "./events";

vi.mock("./supabase", () => ({ getPublicClient: vi.fn() }));
import { getPublicClient } from "./supabase";

const ev = (id: string, startsAt: string): EventItem => ({
  id, title: id, venue: "", city: "", startsAt, url: null,
});
const now = new Date("2026-12-20T10:00:00Z");

afterEach(() => vi.mocked(getPublicClient).mockReset());

describe("splitEvents", () => {
  it("puts later-today events in upcoming, orders upcoming ascending and past descending", () => {
    const { upcoming, past } = splitEvents(
      [
        ev("yesterday", "2026-12-19T20:00:00Z"),
        ev("older", "2026-11-01T20:00:00Z"),
        ev("later", "2027-02-01T20:00:00Z"),
        ev("tonight", "2026-12-20T23:59:00Z"),
      ],
      now,
    );
    expect(upcoming.map((e) => e.id)).toEqual(["tonight", "later"]);
    expect(past.map((e) => e.id)).toEqual(["yesterday", "older"]);
  });

  it("returns two empty lists for no events", () => {
    expect(splitEvents([], now)).toEqual({ upcoming: [], past: [] });
  });
});

describe("getEvents", () => {
  it("returns empty lists when the client is missing", async () => {
    vi.mocked(getPublicClient).mockReturnValue(null);
    expect(await getEvents(now)).toEqual({ upcoming: [], past: [] });
  });

  it("returns empty lists when the query throws", async () => {
    vi.mocked(getPublicClient).mockReturnValue({
      from: () => { throw new Error("network down"); },
    } as never);
    expect(await getEvents(now)).toEqual({ upcoming: [], past: [] });
  });

  it("returns empty lists when supabase answers with an error", async () => {
    vi.mocked(getPublicClient).mockReturnValue({
      from: () => ({ select: () => ({ eq: async () => ({ data: null, error: { message: "boom" } }) }) }),
    } as never);
    expect(await getEvents(now)).toEqual({ upcoming: [], past: [] });
  });

  it("maps rows and splits them, reading from the lia_events table", async () => {
    const from = vi.fn(() => ({
      select: () => ({
        eq: async () => ({
          data: [{ id: "a", title: "Stage", venue: "Teatro", city: "Torino", starts_at: "2027-01-10T18:00:00Z", url: null }],
          error: null,
        }),
      }),
    }));
    vi.mocked(getPublicClient).mockReturnValue({ from } as never);
    const { upcoming } = await getEvents(now);
    expect(from).toHaveBeenCalledWith("lia_events");
    expect(upcoming).toEqual([
      { id: "a", title: "Stage", venue: "Teatro", city: "Torino", startsAt: "2027-01-10T18:00:00Z", url: null },
    ]);
  });
});
