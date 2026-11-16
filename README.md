# Veoc Tech website

The Veoc Tech site, built on a code rebuild of the “Spartan AI Agency” Framer template (by Delani.pro, licensed through Craftwork). Not for redistribution as a template. Copy lives in `data/*.ts`; anything marked `PLACEHOLDER` there still needs a real value. Image replacements are specified in `IMAGERY.md`.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 — all tokens live in `app/globals.css` (`@theme`)
- Motion for React (`motion/react`) for entrances and UI state; CSS keyframes for the infinite loops
- Phosphor icons

```bash
npm install
npm run dev
```

## Where things are

| Path | What |
| --- | --- |
| `app/globals.css` | Design tokens: colors, type scale, radii, breakpoints (`md` 810 px, `lg` 1200 px), motion easings |
| `lib/motion.ts` | Shared springs, stagger and viewport settings |
| `data/*.ts` | All page copy and image references, typed. Edit content here |
| `components/ui/` | Shared pieces: `Button`, `Reveal`, `Ticker`, `ScrollText`, `Counter`, `Accordion`, cards |
| `components/sections/` | One file per page section |
| `public/media/` | Images and video copied from the template — replace with your own |

## Motion rules used throughout

- Entrances run once when ~20 % of the element is visible (`Reveal`), fade only under `prefers-reduced-motion`.
- Only `transform`, `opacity` and `filter` are animated. Size changes (accordions, expanding cards) use Motion layout (FLIP) animations.
- Content is fully visible without JavaScript (`<noscript>` override in `app/layout.tsx`).
