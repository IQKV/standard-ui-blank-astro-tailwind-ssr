import { afterEach, describe, expect, it, vi } from "vitest";

import { logger } from "./logger";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("logger", () => {
  it("emits info entries as JSON on stdout", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});

    logger.info("started", { requestId: "abc" });

    expect(spy).toHaveBeenCalledTimes(1);
    const entry = JSON.parse(String(spy.mock.calls[0]?.[0]));
    expect(entry).toMatchObject({ level: "info", message: "started", requestId: "abc" });
    expect(typeof entry.ts).toBe("string");
  });

  it("emits warn and error entries on stderr", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    logger.warn("careful");
    logger.error("boom");

    expect(spy).toHaveBeenCalledTimes(2);
    expect(JSON.parse(String(spy.mock.calls[1]?.[0]))).toMatchObject({
      level: "error",
      message: "boom",
    });
  });
});
