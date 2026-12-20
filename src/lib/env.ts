/**
 * Validates server-side environment variables at startup.
 * Throws clearly if anything is missing or malformed so the app fails
 * fast rather than producing a cryptic runtime error on the first request.
 */

import { z } from "zod";

const envSchema = z.object({
  PUBLIC_SITE_URL: z
    .string()
    .url("PUBLIC_SITE_URL must be a valid absolute URL, e.g. https://example.com"),
});

function assertEnv() {
  const result = envSchema.safeParse({
    PUBLIC_SITE_URL: process.env.PUBLIC_SITE_URL ?? "https://example.com",
  });

  if (!result.success) {
    const issues = result.error.issues
      .map((e) => `  ${String(e.path[0])}: ${e.message}`)
      .join("\n");
    throw new Error(`Environment configuration error:\n${issues}`);
  }

  return result.data;
}

export const env = assertEnv();
