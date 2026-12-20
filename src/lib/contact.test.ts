import { describe, expect, it } from "vitest";
import { validateContact } from "./contact";

const valid = { name: "Maria Rossi", email: "maria@example.com", message: "Vorrei invitarla a tenere uno stage." };

describe("validateContact", () => {
  it("accepts a valid message", () => {
    const r = validateContact(valid);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data).toEqual(valid);
  });

  it("rejects a name shorter than 2 or longer than 100 characters", () => {
    expect(validateContact({ ...valid, name: "A" }).ok).toBe(false);
    expect(validateContact({ ...valid, name: "A".repeat(101) }).ok).toBe(false);
  });

  it("rejects an invalid email", () => {
    const r = validateContact({ ...valid, email: "not-an-email" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.email).toBeTruthy();
  });

  it("rejects a message shorter than 10 or longer than 2000 characters", () => {
    expect(validateContact({ ...valid, message: "ciao" }).ok).toBe(false);
    expect(validateContact({ ...valid, message: "x".repeat(2001) }).ok).toBe(false);
  });

  it("strips HTML tags from the text", () => {
    const r = validateContact({ ...valid, message: "Ciao <script>alert(1)</script><b>Lia</b>, scrivo per uno stage" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.message).not.toContain("<");
      expect(r.data.message).toContain("Lia");
    }
  });

  it("flags the honeypot field when filled", () => {
    const r = validateContact({ ...valid, website: "http://spam.example" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.website).toBeTruthy();
  });

  it("treats missing fields as errors", () => {
    expect(validateContact({}).ok).toBe(false);
  });
});
