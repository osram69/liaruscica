import { afterEach, describe, expect, it, vi } from "vitest";
import { getPublicClient } from "./supabase";

afterEach(() => vi.unstubAllEnvs());

describe("supabase clients", () => {
  it("returns null for the public client when env vars are missing", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    expect(getPublicClient()).toBeNull();
  });

  it("returns a client for the public client when env vars are set", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon-key");
    expect(getPublicClient()).not.toBeNull();
  });
});
