import { describe, expect, it } from "vitest";
import { embedUrl } from "./embed";

describe("embedUrl", () => {
  it("converts YouTube watch and short links", () => {
    expect(embedUrl("https://www.youtube.com/watch?v=abc123XYZ_-")).toBe("https://www.youtube-nocookie.com/embed/abc123XYZ_-");
    expect(embedUrl("https://youtu.be/abc123XYZ_-")).toBe("https://www.youtube-nocookie.com/embed/abc123XYZ_-");
  });

  it("converts Vimeo links", () => {
    expect(embedUrl("https://vimeo.com/123456789")).toBe("https://player.vimeo.com/video/123456789");
  });

  it("rejects non-https, unknown hosts and missing values", () => {
    expect(embedUrl("http://www.youtube.com/watch?v=abc123XYZ_-")).toBeNull();
    expect(embedUrl("https://evil.example.com/watch?v=abc123XYZ_-")).toBeNull();
    expect(embedUrl("https://www.youtube.com.evil.example/watch?v=abc123XYZ_-")).toBeNull();
    expect(embedUrl("not a url")).toBeNull();
    expect(embedUrl("")).toBeNull();
    expect(embedUrl(undefined)).toBeNull();
  });
});
