# Carmine — Design Principles

## Brand mood

**Sharp. Fast. Technical.**

Carmine is for premium digital products that want to feel built, not styled.
It looks like the inside of a workstation: monospace logs, sharp lines,
violet accents, occasional glitch and CRT artifacts. It should feel
deliberate — never decorative for its own sake.

## Visual principles

| Principle       | What it means                                                                  |
| --------------- | ------------------------------------------------------------------------------ |
| Zero radius     | All corners are 0px. Geometry comes from lines, grid, layered surfaces.        |
| Dark-first      | The default theme is dark. Light is a deliberate alternative, not the home.   |
| Density         | Tight spacing, mono uppercase metadata, generous body type for readability.    |
| Linework        | Borders define structure. Shadows are reserved for elevation and glow.         |
| Functional motion | 180ms base, `cubic-bezier(.2,.8,.2,1)`. Fast in, precise, never floaty.       |
| Glitch on intent | Chromatic aberration shows on hover for primary elements only.                |
| Texture layers  | A faint 32px grid, SVG noise, and CRT scan-lines sit behind the page.          |

## Layout rhythm

- Page width: `min(1480px, calc(100% - 120px))`, with vertical rails on both sides drawn by 1px borders. Breaks down to 64px gutters on tablet, 32px on mobile.
- Sections: separated by a single 1px top border. No giant whitespace breaks; the linework does the structuring.
- Grids: `gap: 12px` between cards. Density matters — interfaces should feel populated, not airy.
- Cards: 24px padding, 1px border, optional faint internal grid (20px).

## Density rules

- Body copy: 15–17px Inter, line-height 1.6.
- Labels and metadata: 10–12px JetBrains Mono, uppercase, tracking ~0.05–0.07em.
- Display headlines: Space Grotesk 700, line-height 1.05.
- Pixel accents: VT323 — used sparingly for terminal-flavored CTAs, never for paragraph copy.

## Geometry

Every element is a rectangle with a 1px border. Layered surfaces
communicate depth: `--surface` sits on `--bg`; `--surface-2` is the head
of a panel; `--surface-3` is a deeper recess. The grid background turns
the page into a CAD drawing, not a flat plane.

## Motion behavior

- `--motion-fast` (80ms): hover states on small targets (dropdown items, tabs).
- `--motion-normal` (180ms): default for everything else.
- `--motion-slow` (320ms): reveal animations, fade-up entrances.
- `--ease-carmine`: `cubic-bezier(.2, .8, .2, 1)` — quick start, controlled finish.
- Glitch keyframes (`carmine-glitch-shadow`, `carmine-glitch-h1`, `carmine-glitch-layer-a/b`) are reserved for primary CTAs and the hero headline.

## Theme logic

Both themes share the same semantic API (`--background`, `--foreground`,
`--card`, `--primary`, etc.). Authoring against semantic tokens means a
component built once works in both themes. The light theme tones down
glow intensity and softens the noise/scan-line layers; everything else
maps 1:1.

## Accessibility

- Focus state: 2px solid `--ring`, 3px offset, on every interactive element.
- Reduced motion: a global `@media (prefers-reduced-motion: reduce)` rule clamps animations to 1ms.
- Color contrast: text uses `--foreground` or `--text-soft`; never `--muted` for primary content.
- Selection: `::selection` is `--primary` on `--primary-foreground` so highlighted text is high contrast.
