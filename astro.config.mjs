import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: import.meta.env.PUBLIC_SITE_URL ?? "https://example.com",
  vite: {
    plugins: [tailwindcss()],
  },
  output: "server",
  integrations: [sitemap()],
  // TODO: re-enable once ingress propagates correct Origin/Host headers
  security: {
    checkOrigin: false,
  },
  adapter: node({
    mode: "standalone",
  }),
  telemetry: false,
});
