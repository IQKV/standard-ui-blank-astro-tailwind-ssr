import { afterEach, describe, expect, it, vi } from "vitest";

const ORIGINAL_URL = process.env.PUBLIC_SITE_URL;

afterEach(() => {
  if (ORIGINAL_URL === undefined) {
    delete process.env.PUBLIC_SITE_URL;
  } else {
    process.env.PUBLIC_SITE_URL = ORIGINAL_URL;
  }
  vi.resetModules();
});

describe("env", () => {
  it("falls back to the example URL when PUBLIC_SITE_URL is unset", async () => {
    delete process.env.PUBLIC_SITE_URL;

    const { env } = await import("./env");

    expect(env.PUBLIC_SITE_URL).toBe("https://example.com");
  });

  it("throws a descriptive error for a malformed PUBLIC_SITE_URL", async () => {
    vi.resetModules();
    process.env.PUBLIC_SITE_URL = "not-a-url";

    await expect(import("./env")).rejects.toThrow(/PUBLIC_SITE_URL/);
  });
});
