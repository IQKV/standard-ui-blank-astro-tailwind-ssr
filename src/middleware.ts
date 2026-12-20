import { defineMiddleware } from "astro:middleware";

// ---------------------------------------------------------------------------
// Plausible Analytics origin whitelist for CSP.
// Injected via container env vars as PUBLIC_PLAUSIBLE_ORIGIN.
// Guard against accidental multi-origin / whitespace so we never widen CSP by mistake.
// ---------------------------------------------------------------------------
const rawPlausibleOrigin = (process.env.PUBLIC_PLAUSIBLE_ORIGIN ?? "").trim();
const plausibleOriginForCsp: string | null = /^https?:\/\/[A-Za-z0-9._\-:]+$/.test(
  rawPlausibleOrigin,
)
  ? rawPlausibleOrigin
  : null;

// ---------------------------------------------------------------------------
// Middleware — security headers on every response.
// ---------------------------------------------------------------------------

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  const scriptSrc = ["'self'", "'unsafe-inline'"];
  const connectSrc = ["'self'"];
  if (plausibleOriginForCsp) {
    scriptSrc.push(plausibleOriginForCsp);
    connectSrc.push(plausibleOriginForCsp);
  }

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
