import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/supabase", () => ({ getPublicClient: vi.fn() }));
import { getPublicClient } from "@/lib/supabase";
import { sendContact } from "./contact";

const form = (o: Record<string, string>) => {
  const f = new FormData();
  Object.entries(o).forEach(([k, v]) => f.set(k, v));
  return f;
};
const valid = { name: "Maria Rossi", email: "maria@example.com", message: "Vorrei invitarla a uno stage." };

afterEach(() => vi.mocked(getPublicClient).mockReset());

describe("sendContact", () => {
  it("fakes success and saves nothing when the honeypot is filled", async () => {
    const r = await sendContact({ status: "idle" }, form({ ...valid, website: "http://spam" }));
    expect(r.status).toBe("ok");
    expect(getPublicClient).not.toHaveBeenCalled();
  });

  it("returns field errors for invalid input without touching the database", async () => {
    const r = await sendContact({ status: "idle" }, form({ name: "", email: "x", message: "" }));
    expect(r.status).toBe("error");
    expect(r.errors?.email).toBeTruthy();
    expect(r.values?.email).toBe("x");
    expect(getPublicClient).not.toHaveBeenCalled();
  });

  it("inserts a valid message into lia_contact_messages and reports ok", async () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    const from = vi.fn(() => ({ insert }));
    vi.mocked(getPublicClient).mockReturnValue({ from } as never);
    const r = await sendContact({ status: "idle" }, form(valid));
    expect(from).toHaveBeenCalledWith("lia_contact_messages");
    expect(r.status).toBe("ok");
    expect(insert).toHaveBeenCalledWith(valid);
  });

  it("reports a generic error when the client is missing", async () => {
    vi.mocked(getPublicClient).mockReturnValue(null);
    const r = await sendContact({ status: "idle" }, form(valid));
    expect(r.status).toBe("error");
    expect(r.errors?.form).toBeTruthy();
  });
});
