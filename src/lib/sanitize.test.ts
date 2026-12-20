import { describe, expect, it } from "vitest";

import { sanitizeEmail, sanitizeMessage, sanitizeName, sanitizeText } from "./sanitize";

describe("sanitizeText", () => {
  it("strips HTML tags but keeps the inner text", () => {
    expect(sanitizeText("<b>Hello</b>")).toBe("Hello");
  });

  it("trims surrounding whitespace", () => {
    expect(sanitizeText("  spaced  ")).toBe("spaced");
  });
});

describe("sanitizeName", () => {
  it("collapses internal whitespace runs", () => {
    expect(sanitizeName("John   Doe")).toBe("John Doe");
  });

  it("removes markup", () => {
    expect(sanitizeName("<i>Ada</i> Lovelace")).toBe("Ada Lovelace");
  });
});

describe("sanitizeEmail", () => {
  it("lower-cases the address", () => {
    expect(sanitizeEmail("Foo@Bar.COM")).toBe("foo@bar.com");
  });
});

describe("sanitizeMessage", () => {
  it("preserves internal newlines", () => {
    expect(sanitizeMessage("line1\nline2")).toBe("line1\nline2");
  });

  it("normalises CRLF newlines", () => {
    expect(sanitizeMessage("line1\r\nline2")).toBe("line1\nline2");
  });

  it("strips markup while keeping newlines", () => {
    expect(sanitizeMessage("<p>a</p>\n<p>b</p>")).toBe("a\nb");
  });
});
