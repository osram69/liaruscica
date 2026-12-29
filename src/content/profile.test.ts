import { describe, expect, it } from "vitest";
import { profile } from "./profile";

describe("profile content", () => {
  it("keeps the short bio within 400 characters", () => {
    expect(profile.bioShort.length).toBeGreaterThan(0);
    expect(profile.bioShort.length).toBeLessThanOrEqual(400);
  });

  it("lists credits in ascending year order with no empty text", () => {
    const years = profile.credits.map((c) => c.year);
    expect(years).toEqual([...years].sort((a, b) => a - b));
    expect(profile.credits.every((c) => c.text.trim().length > 0)).toBe(true);
  });

  it("offers three services, each with a title and a text", () => {
    expect(profile.services).toHaveLength(3);
    expect(profile.services.every((s) => s.title && s.text)).toBe(true);
  });

  it("states the positioning with both disciplines", () => {
    const p = profile.positioning.toLowerCase();
    expect(p).toContain("classico spagnolo");
    expect(p).toContain("flamenco");
  });

  it("has public contact details", () => {
    expect(profile.contact.email).toBe("info@liaruscica.it");
    expect(profile.contact.instagram).toContain("instagram.com/liaruscica");
  });
});
