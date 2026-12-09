# Annantha — website

**Next.js 16 + Tailwind CSS 4, statically exported.** No backend, no database.

`next build` writes plain HTML/CSS/JS into `out/` — 33 pages that run on any host
with no Node process. All content is typed TypeScript in `src/content/`.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # static export → out/
npm start          # serves out/ locally to check the real build
npm run typecheck  # tsc --noEmit
```

> **Don't open `out/index.html` directly from Finder.** Next references assets at
> absolute paths (`/_next/...`), which a `file://` page resolves against your disk
> root, so the page loads unstyled. Use `npm run dev` or `npm start` — on a real
> host the absolute paths are correct.

---

## Editing content

Everything the site says lives in **`src/content/`**. Pages, navigation, the
sitemap and internal links all derive from it.

| File | What's in it |
| --- | --- |
| `site.ts` | Phone, email, address, socials, hero headline, stats, "why us", process steps, trust badges |
| `services.ts` | All 10 services — copy, capabilities, spec tables, FAQs |
| `industries.ts` | All 8 industries — challenges, how-we-help, linked services |
| `posts.ts` | Blog articles (body is hand-authored HTML) |
| `types.ts` | The shape of the above |

Add a service by appending one entry to `services.ts`. Its page, the nav
dropdown, the footer, the sitemap and every "related services" block pick it up
automatically — TypeScript will tell you if you miss a field.

---

## Structure

```
src/
  app/                      App Router — one folder per route
    page.tsx                home
    about/ contact/ careers/ tracking/
    services/               index + [slug] detail
    industries/             index + [slug] detail
    insights/               index + [slug] article
    not-found.tsx  sitemap.ts  robots.ts
    globals.css             Tailwind theme + brand tokens
  components/               Header, Footer, Cards, ui.tsx, forms, Icon…
  content/                  all site copy (above)
  lib/schema.tsx            JSON-LD helpers
```

Only five components are client-side (`"use client"`): `Header`, `Reveal`,
`Counter`, `ContactForm`, `TrackingWidget`, `FloatingActions`. Everything else
is a server component and ships zero JavaScript.

---

## Brand

Colours sampled from the logo artwork in `Annantha.pdf`, declared as Tailwind
theme tokens in `globals.css` — so `bg-navy`, `text-orange`, `bg-sand` etc. all
work as normal utilities.

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | `#1E223D` | Headers, dark sections, text |
| `orange` | `#F54F1B` | Primary action, accents |
| `sand` | `#E0DEAE` | Highlights on dark |
| `ivory` | `#F7F6E4` | Soft section backgrounds |
| `teal` | `#336468` | Secondary accent (industries) |

Type: **Poppins** headings, **Inter** body, both via `next/font` (self-hosted at
build time — no render-blocking request to Google).

The logo mark is inline SVG in `components/Logo.tsx`, so it stays sharp at any
size and recolours for light/dark backgrounds.

---

## The contact form

The site is static, so there is no server to post to by default. The form:

1. **With `NEXT_PUBLIC_FORM_ENDPOINT` set** — POSTs JSON there. Works with
   Formspree, Getform, Basin, Web3Forms or your own API. Copy `.env.example` to
   `.env.local` and fill it in.
2. **With nothing set** — opens the visitor's mail client with the enquiry
   pre-filled, so it works from day one.

---

## SEO

Handled already: per-page titles and descriptions, canonical URLs, Open Graph,
`sitemap.xml`, `robots.txt`, and JSON-LD for `LocalBusiness`, `BreadcrumbList`,
`Service`, `FAQPage` and `Article`.

Change `baseUrl` in `src/content/site.ts` if the live domain is not
`https://www.annantha.com`, then rebuild so canonicals and the sitemap match.

---

## Deploying

```bash
npm run build     # → out/
```

- **Vercel** — import the repo; it detects Next.js. (You can also drop `output:
  "export"` from `next.config.ts` to use Vercel's full runtime.)
- **Netlify / Cloudflare Pages** — build command `npm run build`, publish
  directory `out`.
- **Any shared host / S3 / nginx** — upload the contents of `out/`.

`trailingSlash: true` is on, so every route is a real folder with an
`index.html`. That works on static hosts without rewrite rules.

---

## Before going live

1. **Confirm the contact details.** The brand deck is inconsistent — the flyer
   shows `+91 7255 782 940` and `L-25 Radha Vihar`; the business cards show
   `+91 7885 772 940` with `R-27` and `A-20`. The site uses the flyer values,
   with the card number as an alternate on the contact page. Fix in `site.ts`.
2. **Check the stats.** `10+ services` and `8+ industries` are real and counted.
   `24/7 support` and `99% on-time` come from the flyer's claims — replace with
   audited figures or remove them.
3. **Tracking is a demo.** `TrackingWidget.tsx` shows an illustrative timeline.
   Point it at your TMS or courier API to make it live.
4. **Add photography.** Sections use brand-coloured SVG artwork instead of stock
   images. Real photos of your fleet, warehouse and team will lift the site a
   lot — the `Visual` component in `components/ui.tsx` is the slot to replace.
