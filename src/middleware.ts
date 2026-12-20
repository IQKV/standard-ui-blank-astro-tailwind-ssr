import { defineMiddleware } from "astro:middleware";

// ---------------------------------------------------------------------------
// Middleware — security headers on every response.
// ---------------------------------------------------------------------------

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  const scriptSrc = ["'self'", "'unsafe-inline'", "https://plausible.infra.iqkv.com"];
  const connectSrc = ["'self'", "https://plausible.infra.iqkv.com"];

  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      `script-src ${scriptSrc.join(" ")}`, // unsafe-inline needed for Astro's hydration scripts
      "style-src 'self' 'unsafe-inline'", // unsafe-inline needed for Tailwind
      "img-src 'self' data:",
      "font-src 'self'",
      `connect-src ${connectSrc.join(" ")}`,
      "frame-ancestors 'none'",
    ].join("; "),
  );

  return response;
});
