# LuxScales website

Source for https://luxscalesmarketing.com (React, TypeScript, Vite, Tailwind), recovered from the live site.

## Where to edit

| To change | File |
|---|---|
| Services, FAQ, stats, offer and guarantee text | `src/data/content.ts` |
| Intake form questions | `src/data/questions.ts` |
| Call times and days off | Cal.com, under Availability (not in this code) |
| Which Cal.com event opens | `src/lib/cal.ts` |
| Privacy Policy and Terms | `src/data/legal.ts` |
| Where form submissions go (Make.com) | `src/lib/webhook.ts` |
| Google title and description | `index.html` and `src/hooks/useSeo.ts` |
| Colours and animations | `src/index.css` and the class names in `src/components/` |
| Images | `public/images/` |

## Commands

```
npm install
npm run dev      # preview while editing
npm run build    # creates dist/, the folder to publish
npm run build:spa  # plain SPA build without prerendering (fallback/debug)
```

Netlify runs `npm run build` and publishes `dist` (see `netlify.toml`).

### Performance & prerendered SEO

`npm run build` does three things:

1. **Code-splitting** — pages are `React.lazy` routes (`src/main.tsx`) and heavy vendors (React, router, framer-motion, icons) are separate cacheable chunks (`vite.config.ts`). Visitors no longer download the whole site as one bundle.
2. **SSR build** — `vite build --ssr src/prerender.tsx` compiles a server renderer for the SEO pages.
3. **Prerendering** — `scripts/prerender.mjs` renders `/`, `/blog`, every `/blog/:slug` post (from `src/data/blog.ts`), `/privacy` and `/terms` to real static HTML in `dist/**/index.html`, each with its own title, meta description, canonical, Open Graph, and JSON-LD schema. Crawlers and no-JS visitors get full content immediately; React then takes over normally in the browser.

Interactive routes (`/get-started`, `/book`, `/not-a-fit`) stay a normal SPA behind the `/* /index.html` fallback in `public/_redirects`.

## How booking works

Every "Book" button on the homepage opens the qualifying questions at `/get-started`. When the visitor finishes,
the answers go to Make.com and the Cal.com calendar opens at `/book` with their name, email and phone filled in.
Anyone who opens `/book` without answering the questions is sent to `/get-started`.

Visitors who say they aren't licensed yet go to `/not-a-fit` (`src/pages/NotAFitPage.tsx`) instead of the calendar.
Any details they leave there go to Make.com with the source "LuxScales Not Licensed Yet". To turn away another answer,
add `notAFit: true` to it in `src/data/questions.ts`. The page text is about licensing, so update it as well.
