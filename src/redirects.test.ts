import { describe, expect, it } from "vitest";
import { redirects } from "./redirects";

const rule = (source: string) => redirects.find((r) => r.source === source);

describe("legacy redirects", () => {
  it("maps the four old WordPress pages to the new site, permanently", () => {
    expect(rule("/curriculum")?.destination).toBe("/press-kit");
    expect(rule("/galleria")?.destination).toBe("/press-kit#foto");
    expect(rule("/eventi")?.destination).toBe("/#eventi");
    expect(rule("/contatti")?.destination).toBe("/#contatti");
    expect(redirects).toHaveLength(4);
    expect(redirects.every((r) => r.permanent === true)).toBe(true);
  });

  it("has sources without trailing slash (Next also matches the slash variant)", () => {
    expect(redirects.every((r) => !r.source.endsWith("/"))).toBe(true);
  });
});
