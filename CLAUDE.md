# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev         # Development server (http://localhost:3000)
npm run build       # Production build (prerenders every page, llms.txt, sitemap, robots)
npm run preview     # Preview the production build locally
npm run deploy      # Build and deploy to Cloudflare Workers (wrangler deploy)
npm run lint        # ESLint
npm run test:serve  # Serve the built site on http://127.0.0.1:3100 (run after build)
npm run test:e2e    # Playwright suite in tests/site.spec.ts, against port 3100
node scripts/og-images.mjs   # Regenerate the share images in public/og
```

The end-to-end tests run against the **built** site, not the dev server:
`npm run build`, then `npm run test:serve` in one terminal and
`npm run test:e2e` in another. Several bugs only show up there
(prerendered pages, Cloudflare's asset handling). If Playwright's own browser
build is missing, point `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` at any Chromium.

## Architecture

**Stack**: Nuxt 4 (Vue 3, `<script setup>`), TypeScript, plain CSS. No
Tailwind, GSAP or icon library. Deployed to Cloudflare Workers
(`nitro: { preset: "cloudflare_module" }`); `wrangler.jsonc` sets
`assets.html_handling: "drop-trailing-slash"` so `/work` is served at the
same URL as its canonical and sitemap entry (the default 307s to `/work/`).

**Positioning**: WUSLA is a software studio in Kerala that builds its own
products (Hams is the first) and takes on select client work: web
applications, mobile apps, business websites, desktop software and product
design. Avoid "dedicated team / monthly contract / freelance agency" framing.

### Pages & routes

| Route | File | Notes |
|---|---|---|
| `/` | `app/pages/index.vue` | Hams first: `home/HomeLaunch` (hero, demo, countdown) → `HomeHams` (how it works, Android, privacy) → `HomeStudio` ("Made to be used.") → `HomeWork` → `ServiceTiles` → `HomeStart` → `FaqSection` → `ContactBand` |
| `/products/hams` | `app/pages/products/hams.vue` | Hams, the studio's voice-typing app (coming soon) |
| `/work`, `/work/[slug]` | `app/pages/work/` | Client case studies from `content/work.ts` |
| `/services`, `/services/[slug]` | `app/pages/services/` | One page per service from `content/services.ts` |
| `/studio` | `app/pages/studio.vue` | About, principles, Kerala clock |
| `/open-source` | `app/pages/open-source.vue` | Live repos for the `wusla-org` GitHub org (`app/utils/github.ts`) |
| `/start` | `app/pages/start.vue` | Multi-step project brief; posts to `/api/contact` |

Unknown `[slug]`s throw a real 404. Old URLs (`/portfolio/**`,
`/capabilities`, `/company`, `/applications`, `/projects`) 301 to their new
homes via `routeRules` in `nuxt.config.ts`. The list of prerendered pages is
the `pages` array at the top of that file. Add new routes there and to the
sitemap `urls`.

`/start` is prerendered **without** a query string, so anything read from
`?email`, `?stage` or `?service` must be applied in `onMounted`, not in setup.

`app/layouts/default.vue` wraps every page in `#top` with the skip link,
`LaunchBar`, `SiteHeader` and `SiteFooter`. The header's button is "Get
Hams" (→ `/products/hams#get`); "Start a project" is a nav link.

### The Hams launch

Hams launches on Mac and Android on **16 December 2026**. The single
source is `launch` in `content/products.ts` (`at` is midnight in Kerala,
`+05:30`). Every piece of copy that mentions the launch takes a launched
flag instead of hard-coding a tense: `launchSentence(out)`,
`hamsPlatforms(out)`, `hamsFaqs(out)` and `siteFaqs(out)`.

- Pages get the flag from `useLaunched()` (or `useLaunch()`, which adds the
  countdown). It starts from the server render, so hydration matches, and
  flips in the browser at `launch.at`. The home countdown, the Hams page,
  the FAQs and `LaunchBar` (the mint line above the header on every page
  except `/` and `/products/hams`) all switch to "Out now" by themselves.
- Build-time outputs (prerendered HTML, page descriptions, FAQ JSON-LD,
  `llms.txt`) call `isLaunched()` when they're generated.

**Launch-day procedure (on or after 16 December):**

```bash
node scripts/og-images.mjs   # the home share image's chip becomes "Out now"
npm run deploy
```

`LaunchTimeline.vue` (home, under the hero, and the Hams page) renders
`hamsTimeline(out)`: dated rows come from the GitHub releases of Hams, the
"Today" row disappears at launch and 16 Dec becomes "Out now". Add a row
only for a release or date that can be checked.

Commit the regenerated `public/og/launch.png`. When the Google Play URL is
known, set `hams.androidUrl` (it points at `hams.wusla.co/#android` until
then). The `/services/mobile-apps` copy says "on Google Play from 16
December 2026", which stays true after launch.

### Content

All copy and facts live in `content/`. Pages and components render from it,
and so do the schema, `llms.txt` and the share images:

- `site.ts`: URL, `@id`s, email, nav, address, `CHECKED` (the date facts
  were last verified, used as sitemap `lastmod`).
- `products.ts`: Hams and its launch. Facts come from https://hams.wusla.co
  (free with email sign-in; macOS 12+ on Apple Silicon and Intel; Android
  keyboard on Google Play from launch day; Windows in progress) and the
  launch date from the WUSLA team. Re-check before changing anything.
- `work.ts`: four real client projects. PG Campus is archived (its demo was
  offline when checked).
- `services.ts`, `studio.ts`, `faq.ts`.

**Honesty rule**: real work and facts only. No invented clients, metrics,
testimonials, logos or placeholder products. Don't claim things that can't
be checked (e.g. signed/notarised builds, user testing).

### Styling system

One global stylesheet, `app/assets/css/main.css`, is the source of truth
(components add small `<style scoped>` blocks). Tokens are in `:root`:

- Emerald: `--deep #0A3B2A`, `--em #0E5138`, `--em-lit #146848`. Used for
  the moments that matter (hero, the product, studio, the close), not
  everywhere.
- `--mint #8EE3B1`: the bright action colour on dark ground. `--mint-p` is
  its pale tint.
- `--gold #D4B062` (kasavu gold): only for things that are live (`.dot`).
- Neutrals: `--ink #0C110E`, `--paper #F6F5F0`, `--paper-2 #ECEAE2`,
  `--bone #F4F3EC`. Hams' own dark is `--hams` / `--hams-2`.
- Type: Cabinet Grotesk only (400/500/800), self-hosted from
  `public/fonts/` and preloaded in `app.vue`. Fluid sizes `--s-small`,
  `--s-body`, `--s-lead`, `--s-head`, `--s-head-2` and `--s-hero`.

**Chapters**: every full-width section is `.ch` plus one chapter class:
`c-deep`, `c-em`, `c-hams`, `c-ink`, `c-paper` or `c-paper2`. The chapter
sets the ground and text plus the local variables `--btn`, `--btn-ink`,
`--soft`, `--hair`, `--tile` and `--accent`, so primitives (`.btn`, `.tl`,
`.card`) adapt to whatever they sit on. Use those variables rather than
hard-coding colours inside a section.

**Header colour** follows the chapter under it. Before script runs, CSS
`:has()` rules in `main.css` ("header") pick it from the page's first
chapter. After mount, `SiteHeader.vue` repaints on scroll from its
`palette` map. A new chapter class needs an entry in both places.

Layout: `.g` is the 12-column grid (max 1440px), `.full` spans it, and the
outer margin is `--m`. Inner pages open with `PageHead.vue` (`.ph`), which
also emits the BreadcrumbList.

### Motion

CSS only. Scroll reveals use scroll-driven animations on a `view()`
timeline: `.rv` lifts in and `.zm` scales in. The home launch hero and inner
page heads animate as whole blocks with `rise-px` (never per line, so a
heading can't overlap the text under it mid-animation). Everything has a `prefers-reduced-motion` fallback
that leaves content fully visible (the tests check this). `HamsDemo.vue`
loops a typing demo, server-renders its finished state, and swaps Play/Pause
for a "Next example" button under reduced motion.

### SEO / AEO / GEO

- `usePageSeo({ title, description, image?, absoluteTitle? })` in
  `app/composables/useSchema.ts` sets the title, description, Open Graph and
  Twitter tags. The title template is `%s · WUSLA`.
- `useSchema(nodes)` adds a JSON-LD `@graph`. `app.vue` declares
  `Organization` (`https://wusla.co/#org`) and `WebSite`. Pages add
  `SoftwareApplication` (Hams), `Service`, `CreativeWork`, `FAQPage`,
  `BreadcrumbList`, `CollectionPage`, `AboutPage` and `ItemList`.
  `FaqSection.vue` emits its own `FAQPage`.
- Canonical URLs come from `app.vue`. Pages have no trailing slash, except
  the home page (`https://wusla.co/`).
- `/llms.txt` and `/llms-full.txt` are generated from `content/` by
  `server/utils/llms.ts` and prerendered.
- Robots (in `nuxt.config.ts`) explicitly allow the AI crawlers. Sitemap
  entries carry `lastmod` from `CHECKED`, and `/start` is excluded.
- Share images are 1200×630 PNGs in `public/og/`, one per page type.
  Regenerate them after changing a title in `content/`. They use Helvetica,
  because sharp/librsvg can't load woff2.

### Contact form

`/start` and the home `ContactBand` (a GET form that carries `email` into
`/start`) both lead to `server/api/contact.post.ts`. It validates the
input and sends through the Resend REST API (`RESEND_API_KEY` from
`event.context.cloudflare.env`) to `hello@wusla.co`. Responses are
`Cache-Control: no-store`.

### Key conventions

- Canonical domain is `https://wusla.co` (`content/site.ts` `SITE_URL`,
  `nuxt.config.ts` `site.url`, `package.json` `homepage`). Keep these in
  sync.
- `docs/redesign-concept/` is the static prototype the current design was
  built from. It is reference only and is not deployed.
