# Project: 07 Star Marketing

Digital marketing + book publishing agency site (USA). Astro static site.

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

## Stack
Astro 5 + Bootstrap 5 (CSS **and** bundle JS) + lucide-static icons + sharp.
No framework runtime, no Tailwind.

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
- `src/components/Icon.astro` — inlines lucide-static SVGs at build time.
- Images: plain ESM imports, no lookup helper. A one-off image is imported in
  the component that shows it; artwork used by a looped section is imported at
  the top of `src/data/site.js` and set straight onto the item's `art` key, so
  `<Image src={item.art} />` receives real ImageMetadata.

## Conventions
- BEM-ish flat class names: `.block`, `.block__el`, `.block--variant`.
- Mobile-first. Reach for a Bootstrap component or utility FIRST; write custom
  CSS only for what Bootstrap does not provide.
- Scroll animation is opt-in via `data-reveal` / `data-reveal-group`.
- Every animation must have a `prefers-reduced-motion: reduce` path.

## Key Decisions
- Two service identities carry the brand, and colour is what separates them:
  DIGITAL MARKETING = charcoal (`--mk-*`), BOOK PUBLISHING = red (`--pb-*`).
  Marketing is the PRIORITY service: it runs first everywhere there is an
  order (hero clause, duo split, service grids, final CTA) and sits on the
  plain white ground; publishing follows on the red-tinted band
  (`--surface-pb`).
- A section declares its identity with `.id-marketing` / `.id-publishing`,
  which only re-points `--accent`. Eyebrow, heading accent word, icon tiles,
  card rules, badges and buttons all read `--accent`, so one class recolours
  the whole block. Never hardcode a brand colour in a component — set the
  identity instead.
- Two families only: Outfit (display/headings) + Inter (body, UI, labels).
- Outfit has no true italic. Accents use weight + colour; never
  `font-style: italic`, which would render a synthesised oblique.
- Red has two tokens: `--pb-600` (#A61723) for red on light, `--pb-400`
  (#DC5762) for red on dark. One red for both fails 4.5:1 in one direction.
  `npm run check:contrast` verifies all 37 pairs against the live tokens.
- Brand surfaces are gradients, not flat fills: `--grad-brand` (charcoal →
  deep red → red) and `--grad-red`. Buttons carry the ramp at 180% width and
  slide `background-position` on hover, so EVERY hover on the site resolves to
  red regardless of which identity the control belongs to.
- Text selection is blue (`--sel-bg`), not the brand colour — brand-coloured
  selection read as a black smear on the dark sections.
- The header shrinks but never hides. Hiding it on scroll-down toggled a class
  at a threshold and read as a flicker; the shrink uses hysteresis (adds at
  56px, removes at 24px) so a wheel nudge cannot re-toggle it per frame.
- Header and footer show the logo only. The wordmark text was removed at the
  client's request — the mark carries the brand.
- Bootstrap is used as a component library, not just a grid. The navbar,
  collapse, dropdowns, nav-pills/tab-panes and accordion are Bootstrap
  components driven by its bundle JS (imported in Base.astro). There is no
  hand-written accordion, tabs or drawer code.
- global.css does two things only: re-points Bootstrap CSS variables
  (--bs-body-*, --bs-btn-*, --bs-accordion-*, --bs-navbar-*, --bs-card-*,
  --bs-dropdown-*) at the brand tokens, and adds the blocks Bootstrap has no
  component for (hero, duo-split, chain, proof grid, sticky-shrink header).
  Prefer setting a --bs-* variable over writing an overriding rule.
- The header has NO fixed height: it is sized by navbar padding plus the logo,
  and shrinking reduces --bs-navbar-padding-y.

- NEVER reintroduce an `import.meta.glob` image helper. Eager-globbing the
  asset folder imports every file in it whether or not a page uses it, so the
  dev server re-walks and re-processes unused images on each request, and two
  files sharing a basename (`Grow the numbers.png` / `.jpg`) resolve by glob
  order rather than intent. Explicit imports pull in exactly what is used.

## Things That Look Wrong But Aren't
- `.h-sec em` paints the accent word AND draws a rule under it. The rule is
  not decoration: in a marketing section `--accent` IS the heading colour, so
  colour alone would leave the marked word invisible.
- `--pb-400` fails contrast on white (3.8:1) on purpose — it is the dark-only
  red. `check:contrast` asserts this rather than reporting it as a failure.
- The identity override is written twice (`.section--dark.id-x` and
  `.section--dark .id-x`) because the class sometimes sits ON the dark section
  and sometimes on a column inside it.
- The header scroll handler is rAF-driven, so it does nothing in a background
  tab. That is correct for production and only bites during headless testing.
- The nav hover underline uses .nav-link::before, not ::after. Bootstrap draws
  the dropdown caret with .dropdown-toggle::after; overriding that pseudo-
  element left the caret's border triangle stranded under the label.
- window.bootstrap is undefined at runtime. Vite bundles the UMD file as a
  module so it never attaches a global — the data-API listeners still register
  on import, which is what the components actually need.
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
