# Astro + Tailwind 4 Application Template

Astro SSR website starter — Tailwind CSS 4 styling, security-header middleware, structured logging, input sanitization utilities, and the Resend client preinstalled for email sending.

Built on Astro SSR + Tailwind CSS 4 + Resend.

---

## Quick Start

```bash
pnpm install
cp .env.example .env
pnpm dev
# → http://localhost:4321
```

## Environment Variables

```bash
PUBLIC_SITE_URL=https://example.com

# Optional — used only if you add email sending on top of the starter.
# RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
# RESEND_FROM=noreply@example.com
# RESEND_TO=you@youremail.com
```

## Structure

```
src/
├── components/
│   └── Footer.astro        # footer
├── layouts/
│   └── BaseLayout.astro    # HTML shell (meta, OG/Twitter, analytics)
├── styles/
│   └── globals.css         # Tailwind CSS 4 entry (@import + @theme tokens)
├── middleware.ts           # security headers + CSP
├── pages/
│   ├── index.astro         # placeholder landing page (SSR)
│   ├── 404.astro
│   └── 500.astro
└── lib/
    ├── env.ts              # env validation
    ├── logger.ts           # structured logger
    └── sanitize.ts         # input sanitization helpers
```

The `resend` package ships as a dependency, so `new Resend(process.env.RESEND_API_KEY)`
works out of the box once the optional `RESEND_*` variables above are set.

Tailwind is wired via the `@tailwindcss/vite` plugin in `astro.config.mjs` (no
PostCSS config, no `tailwind.config` file). Theme tokens such as custom animation
utilities are declared with `@theme` in `src/styles/globals.css`.

## Scripts

| Command      | Description                   |
| ------------ | ----------------------------- |
| `pnpm dev`   | Dev server at localhost:4321  |
| `pnpm build` | Type-check + production build |
| `pnpm start` | Run built Node.js server      |

## License

Proprietary. See [LICENSE](LICENSE) for details.
