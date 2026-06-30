# Lumio — Premium Design Electronics

A static, conversion-focused storefront landing for **Lumio**, a fictional premium
design-electronics brand (sound, light and lifestyle gadgets). Built as a portfolio
piece to demonstrate senior UI/UX and front-end craft: editorial typography, a bento
product grid, soft micro-interactions, and an accessible, mobile-first build.

**Live demo:** https://yagami-reverse.github.io/lumio/ _(placeholder)_

---

## Design direction

Minimalism + bento grid + editorial typography, with the restrained, expensive feel of
Aesop / SSENSE / Apple — generous whitespace, large serif display headings, and a single
refined accent.

### Palette — warm light theme, one accent

| Token            | Hex       | Role                                   |
| ---------------- | --------- | -------------------------------------- |
| `paper`          | `#F6F3EC` | Warm near-white canvas (background)    |
| `sand`           | `#EFEAE0` | Slightly deeper warm tile / sections   |
| `ink`            | `#1A1A17` | Near-black ink (primary text)          |
| `mute`           | `#6B675E` | Warm muted text                        |
| `line`           | `#E2DCD0` | Hairline borders                       |
| **`forest`**     | `#1F3D2B` | **The accent** — deep forest green     |
| `forest.deep`    | `#16301F` | Hover / pressed accent                 |
| `clay`           | `#B4754D` | Secondary warm tone for small details  |

**Why forest green?** A single deep, organic green reads as premium and considered rather
than trendy — it pairs naturally with the warm paper background and the brand's
sustainability story, and gives the storefront a calm, editorial confidence without the
loud gradients of a generic template.

### Fonts

- **Fraunces** (serif display) — large editorial headings and pull-quotes. Elegant,
  timeless, with an opsz/italic axis used for emphasis ("_considered_").
- **Inter** (sans) — body copy, navigation, UI. Neutral and highly legible at small sizes.

Loaded via Google Fonts `@import` in `src/index.css`.

---

## Sections

Single page: sticky minimal navbar (logo · nav · search · cart) → editorial hero with
product visual → **featured bento grid** (varied tile sizes, hover-zoom, quick-add) →
category showcase → "Why Lumio" brand values → bestsellers grid → editorial forest-green
**story band** → newsletter CTA → footer. A slide-in **cart drawer** (UI only) is toggled
from the cart icon, with sample items, quantity steppers and a live subtotal.

## Quality notes

- **Responsive**, mobile-first (verified at 375 / 768 / 1024 / 1440).
- **Accessible**: skip link, `focus-visible` rings, `aria-label`s on every icon button,
  alt text on all product imagery, `aria-live` on the newsletter status, and a full
  `prefers-reduced-motion` reset.
- **Micro-animations**: scroll-reveal via framer-motion, smooth hover-zoom on product
  cards, subtle navbar background on scroll.
- Product imagery from **Unsplash**; icons are **lucide-react** SVGs (no emoji).

---

## Tech stack

- **React 18** + **TypeScript**
- **Vite 5** (`@vitejs/plugin-react-swc`)
- **Tailwind CSS 3** (custom design tokens in `tailwind.config.ts`)
- **framer-motion** — scroll-reveal & drawer transitions
- **lucide-react** — icons

## Run locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check (tsc --noEmit) + production build
npm run preview  # preview the production build
```

## Deployment

Configured for **GitHub Pages** with `base: "/lumio/"` in `vite.config.ts`. The
`.github/workflows/deploy.yml` workflow builds and publishes `dist/` on push to `main`;
`scripts/spa-fallback.mjs` writes a `404.html` so direct links resolve.
