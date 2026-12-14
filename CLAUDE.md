# EM Architecture website

Portfolio site for EM Architecture, an architecture studio in Brasschaat and Antwerp (Belgium).
Live at https://em-architecture.com. Next.js 16 (App Router, Turbopack), React 19, Tailwind v4. Hosted on Vercel, deploys from `main`.

Read this before touching anything visual. Every rule here came out of real feedback from the owner; don't undo them.

## Look and feel

Quiet, calm, editorial. Lots of air, thin lines, small type, nothing loud. If a change makes the page busier, it's probably wrong.

### Colours (app/globals.css)

| Token | Value | Use |
|---|---|---|
| `--background` | `#faf9f7` | page (under a fixed concrete texture at 15% and grain at 3%) |
| `--foreground` | `#1a1a1a` | text, always used with opacity (see below) |
| `--accent` | `#8b7355` | warm bronze: active-menu dot, focus ring, hover. Use sparingly |
| logo | `#4d4943` | warm charcoal. The logo must never be pure black |

Text opacity steps: headings `text-foreground`, body `/80`, secondary `/70`, labels `/60`, inactive menu `/55`.
Hairlines: `h-px bg-foreground/20` to `/25`; the Portfolio line is deliberately extra subtle (`/12`).

### Fonts

- **Montserrat** for all text. It's self-hosted from `app/fonts/` through `next/font/local` in `lib/fonts.ts`. Don't switch back to `next/font/google`: its download fails randomly on Vercel and breaks the deploy.
- **Cormorant Garamond 400** is used only inside the logo SVG (`components/Logo.tsx`). Never use it for page text: the owner rejected serif body text.
- One text family only. "Too many different fonts" was explicit feedback.
- Weights: 300 (light) for body and headings, 400 to 500 for tiny uppercase labels. No bold.
- In Tailwind v4, `@theme inline` variables aren't emitted as CSS variables, so `body` points straight at `var(--font-montserrat)`. Don't route it through `--font-sans`.

### Type scale (keep it consistent)

| Role | Classes |
|---|---|
| Section title (About, Vijverhuis, Contact) | `font-light uppercase text-lg md:text-xl tracking-[0.28em]` (Vijverhuis is one step bigger, `tracking-[0.3em]`). The owner likes these wide titles |
| Small label (Services, Residential, form labels, hero place line) | `text-[0.62rem]` to `text-[0.7rem]`, `font-medium uppercase tracking-[0.3em]` to `[0.36em]`, `text-foreground/60` |
| Body paragraph | `text-[0.88rem] sm:text-[0.93rem] font-light leading-[2] tracking-[0.015em] text-foreground/80 text-balance`, max width about `33rem` |
| Lists and small body | `text-[0.8rem] sm:text-[0.84rem] leading-[2.1]` |
| Quote | `italic font-light`, `text-[0.95rem]` up to `md:text-xl`, `tracking-[0.04em]` |
| Menu | `text-[0.6rem]` to `[0.66rem]`, uppercase, `tracking-[0.26em]` to `[0.3em]` |

Body text stays in sentence case. An all-caps body version was tried and rejected.

Paragraphs use `text-balance` so no word is left alone on the last line. The owner noticed and disliked orphans ("blik." alone on a line). Check line breaks in **both** languages after any copy change.

### Spacing and layout

- Generous whitespace: sections are `min-h-screen`, and blocks sit `mt-10` to `mt-14` apart.
- About: the photo has sharp edges (no rounded corners, no feathered or oval mask; that looked like a funeral card). Its top lines up exactly with the first paragraph (`md:items-start` plus `md:mt-[5.8rem]`). If the heading block changes height, re-measure. The Services and Areas columns must start at the same height.
- Hero: logo, then a short hairline, then "Brasschaat · Antwerp". The line sits between the logo and the place line, not under it.
- Menu: vertical, top right, on desktop and on phones. A centred horizontal row on phones was tried and the owner asked for the vertical one back.
- Entrance animations are CSS only (`.rise`, `.reveal`/`.in` in globals.css, driven by an IntersectionObserver in SitePage). No framer-motion.

## Copy

- Write plainly and specifically. No brochure language: the English About text was rewritten because "high-end studio dedicated to creating exceptional spaces that balance timeless sophistication" read as AI. Mirror the tone of the Dutch text.
- All copy lives in `lib/i18n.ts` (`en` and `nl`). English is the main site at `/`, Dutch at `/nl`. Change both.
- The Portfolio quote "Measure twice, publish once." stays in **English on the Dutch page** too.
- Place names: English "Brasschaat · Antwerp", Dutch "Brasschaat · Antwerpen". Don't repeat "Antwerp" back to back anywhere.

## Performance (the owner is sensitive to scroll lag)

- The Vijverhuis house is a pre-rendered video (`public/vijverhuis/{land,port}-3.{av1,hevc,h264}.mp4` (landscape rendered at 2560x1440; AV1, then HEVC for Safari, then 1080p H.264; about 5MB each)) with webp posters, played by `components/Backdrop.tsx`. Never put a live 3D scene back on the page.
- The home background is a light-study shader (`lib/lightStudy.js`). Keep it cheap.
- The fixed background layers use `will-change: transform`. Don't add `backdrop-filter`, big box-shadows or blur on scrolling elements.

## SEO

Domain em-architecture.com (another business owns em-architecture.be). Vercel serves the site on www.em-architecture.com and redirects the bare domain there, so every canonical, sitemap and structured-data URL uses `https://www.em-architecture.com`. Google flags "page with redirect" if they point at the bare domain. Metadata and hreflang are in `lib/metadata.ts`, structured data in `components/StructuredData.tsx`, sitemap in `app/sitemap.ts`. The share image is `public/og-image-2.jpg`; rename the file if you change it, because WhatsApp caches by URL. Keep `public/googlef7104a77ca99e920.html` (Search Console verification).

## Workflow

- Always run `npx next build` locally before pushing to `main`. If the build fails with a font error, `rm -rf .next` and retry.
- `git fetch origin main && git merge origin/main` before pushing; others commit to main too (e.g. `public/email/`).
- After pushing, check the Vercel deployment actually reached READY.
- Show the owner screenshots (desktop 1440x900 and phone 390x844) before visual changes go live, unless they've said to just ship it.
