# Project: 07 Star Marketing

Digital marketing + book publishing agency site (USA). Astro static site.

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

## Stack
Astro 5 + Bootstrap 5 grid + lucide-static icons + sharp. No framework runtime, no Tailwind.

## Skills — REQUIRED for all UI work
Any task that touches how something **looks, feels, moves, or is interacted with**
must use BOTH of these skills before writing code:

- `ui-ux-pro-max` — design system, palettes, type pairings, UX/a11y rules.
  Python is NOT installed on this machine, so `scripts/search.py` cannot run.
  Query the CSVs in `.claude/skills/ui-ux-pro-max/data/` directly (node/grep) instead.
- `frontend-design` — aesthetic direction, typography, avoiding templated defaults.

This covers: new pages/sections, component work, layout, color, typography,
spacing, animation, responsive behavior, and UI review. Skip only for pure
build config, content-only copy edits, or non-visual scripting.

## Structure (mirrors the Byte Books Publishing project)
- `src/data/site.js` — single source of truth for ALL page copy. Never hardcode
  section copy in a component.
- `src/components/*.astro` — one component per homepage section, in doc order.
- `src/layouts/Base.astro` — html shell, meta, fonts, script entry.
- `src/styles/tokens.css` — every color/size/motion value. Raw hex in a
  component or stylesheet rule is a bug.
- `src/styles/global.css` — all styling. No component-scoped `<style>` blocks.
- `src/scripts/main.js` + `src/scripts/modules/*.js` — one module per behavior,
  each exporting a single `initX()` that no-ops when its target is absent.
- `src/lib/images.js` — `img(name)` glob helper for `<Image />` metadata.
- `src/components/Icon.astro` — inlines lucide-static SVGs at build time.

## Conventions
- BEM-ish flat class names: `.block`, `.block__el`, `.block--variant`.
- Mobile-first. Bootstrap grid for layout; custom CSS for everything else.
- Scroll animation is opt-in via `data-reveal` / `data-reveal-group`.
- Every animation must have a `prefers-reduced-motion: reduce` path.

## Key Decisions
- Two families only: Outfit (display/headings) + Inter (body, UI, and the
  uppercase tracked labels). No serif, no mono → a third family bought
  personality at the cost of clarity, and the client asked for clean.
- Outfit has no true italic. Accents use weight + gold colour; never
  font-style: italic, which would render a synthesised oblique.
- Gold has two tokens: `--gold-ink` (#9B5E07) for text on light, `--gold`
  (#E3B341) for text on dark. One gold for both fails 4.5:1 in one direction.
  `npm run check:contrast` verifies every pair against the live tokens.
- Bootstrap CSS is imported for the grid only.

## Things That Look Wrong But Aren't
- `.container` overrides Bootstrap padding to 24px → a `.row.g-5` pulls -24px
  negative margin, and the default 12px padding leaves a 12px horizontal
  scrollbar.
- `overflow-x: clip` on `html` (not `hidden`) → `hidden` creates a scroll
  container and breaks `position: sticky` on the header.
- No `overflow-x` on `body` for the same reason.

## Workflow
- New section → read `src/data/site.js` first, add copy there, then component.
- Before editing unfamiliar code → /explore-area [dir]
- After all changes → /review
