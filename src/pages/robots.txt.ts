import type { APIRoute } from "astro";

/**
 * Generated rather than a static public/robots.txt so the Sitemap URL always
 * tracks the configured `site` (PUBLIC_SITE_URL) instead of drifting.
 */
export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const lines = ["User-agent: *", "Allow: /"];

  if (site) {
    lines.push("", `Sitemap: ${new URL("sitemap-index.xml", site).href}`);
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
