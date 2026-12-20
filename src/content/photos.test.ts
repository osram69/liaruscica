import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { photos } from "./photos";

const onDisk = (src: string) => existsSync(path.join(process.cwd(), "public", src));

describe("photos", () => {
  it("has a hero photo that exists on disk with alt text", () => {
    expect(photos.hero).not.toBeNull();
    expect(onDisk(photos.hero!.src)).toBe(true);
    expect(photos.hero!.alt.trim().length).toBeGreaterThan(0);
  });

  it("has five gallery photos, all existing, with alt text and sizes", () => {
    expect(photos.gallery).toHaveLength(5);
    for (const p of photos.gallery) {
      expect(onDisk(p.src)).toBe(true);
      expect(p.alt.trim().length).toBeGreaterThan(0);
      expect(p.width).toBeGreaterThan(0);
      expect(p.height).toBeGreaterThan(0);
    }
  });
});
