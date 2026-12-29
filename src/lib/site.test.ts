import { afterEach, describe, expect, it, vi } from "vitest";
import { isIndexable, siteUrl } from "./site";

afterEach(() => vi.unstubAllEnvs());

describe("site url", () => {
  it("defaults to the real domain and drops a trailing slash", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(siteUrl()).toBe("https://liaruscica.it");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://prova.hostingersite.com/");
    expect(siteUrl()).toBe("https://prova.hostingersite.com");
  });

  it("falls back to the real domain when the value is not a URL", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "liaruscica");
    expect(siteUrl()).toBe("https://liaruscica.it");
  });

  it("lets search engines index only the real domain", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://www.liaruscica.it");
    expect(isIndexable()).toBe(true);
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://prova.hostingersite.com");
    expect(isIndexable()).toBe(false);
  });
});