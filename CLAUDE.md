# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # start Vite dev server (hot reload)
npm run build        # tsc -b && vite build (TypeScript check + bundle)
npm run lint         # ESLint across all source files
npm run preview      # serve the dist/ build locally on port 4173

npx playwright test  # run smoke tests (builds first via vite preview)
```

The Playwright suite (`test-check.spec.ts`) runs against `npm run preview` on port 4173. Set `PLAYWRIGHT_BASE_URL` to override.

## Architecture

**Single-file app** — the entire page lives in `src/App.tsx`. There are no separate page or section components; everything is one render tree.

**Content layer** — all copy and data lives in `src/content/site.ts`, exported as typed named exports: `locales` (bilingual EN/AR text), `collections`, `gallery`, `contact`, `assets`, `whatsappUrl`. Swap real copy here without touching `App.tsx`.

**Bilingual / RTL** — locale state is `'en' | 'ar'`. When Arabic is active, `document.documentElement.dir = 'rtl'` is set via `useEffect`. All CSS must be direction-aware.

**Animation system**
- Lenis smooth scroll (`lerp: 0.075`, `wheelMultiplier: 0.82`) drives the scroll tick.
- GSAP ScrollTrigger is wired to Lenis via `lenis.on('scroll', ScrollTrigger.update)`.
- Elements with `data-reveal` get a staggered `autoAlpha + y:24 → 0` fade-up on scroll (skipped for `#hero`).
- Elements with `data-parallax` get scrubbed `yPercent` parallax.
- All animations are gated on `useReducedMotion()` — never skip this guard.

**Design tokens** are declared in the TailwindCSS v4 `@theme {}` block in `src/index.css`:

| Token | Value |
|---|---|
| `--color-royal` | `#4A148C` |
| `--color-peony` | `#AB47BC` |
| `--color-blush` | `#F8BBD0` |
| `--color-cream` | `#FAF9F8` |
| `--color-charcoal` | `#2D2D2D` |
| `--font-family-display` | Cormorant Garamond (serif) |
| `--font-family-body` | Satoshi (sans-serif) |
| `--ease-luxury` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-weight` | `cubic-bezier(0.32, 0.72, 0, 1)` |

Use Tailwind utility classes (`text-royal`, `bg-blush`, etc.) — do not hardcode hex values inline.

**Deploy target** — Netlify. Config in `netlify.toml`; SPA fallback in `public/_redirects`.

## Key facts

- No git repository is initialized. `git init` before any branch/commit work.
- `chunkSizeWarningLimit` is set to 1500 KB in `vite.config.ts` — the main bundle is legitimately large due to GSAP + Three.js deps.
- Source maps are enabled in production builds (`sourcemap: true`). Strip or disable before shipping if bundle size is a concern.
- Contact details (`whatsappNumber`, `email`) in `site.ts` are placeholders — not real production values.
