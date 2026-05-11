# Carmine — Tokens

Two layers:

1. **Brand tokens** — the raw vocabulary (`--bg`, `--surface`, `--primary`, …).
2. **Semantic tokens** — the shadcn-compatible alias layer
   (`--background`, `--foreground`, `--card`, …) that components author against.

Components only reference the **semantic** layer (with a few documented
exceptions for terminal/glow surfaces). That keeps theming a one-file
change in `tokens.css`.

---

## Color — dark theme

| Token             | Value                          | Use                                        |
| ----------------- | ------------------------------ | ------------------------------------------ |
| `--bg`            | `#07070c`                      | App background                             |
| `--bg2`           | `#0c0c14`                      | Slightly lifted background (popovers)     |
| `--surface`       | `#0f0f1a`                      | Card surface                               |
| `--surface-2`     | `#151525`                      | Card head, table head, sidebar             |
| `--surface-3`     | `#1c1c30`                      | Deeper recess (skeletons)                  |
| `--text`          | `#eeeaff`                      | Primary text                               |
| `--text-soft`     | `#bbb6d4`                      | Secondary text                             |
| `--muted`         | `#706c88`                      | Tertiary text, labels                      |
| `--subtle`        | `#3f3c55`                      | Quaternary text, placeholders              |
| `--border`        | `#1e1e34`                      | Default 1px line                           |
| `--border-hi`     | `#30305a`                      | Elevated/active line                       |
| `--primary`       | `#7c5cff`                      | Brand primary                              |
| `--primary-2`     | `#9b7dff`                      | Primary hover                              |
| `--primary-3`     | `#c4b5fd`                      | Primary tint                               |
| `--primary-soft`  | `rgba(124,92,255,.12)`         | Primary background tint                    |
| `--primary-glow`  | `rgba(124,92,255,.4)`          | Primary glow                               |
| `--cyan`          | `#00e5ff`                      | Accent                                     |
| `--green`         | `#00ff88`                      | Success / OK                               |
| `--amber`         | `#ffb800`                      | Warning                                    |
| `--danger`        | `#ff3b5c`                      | Destructive                                |
| `--term-bg`       | `#030308`                      | Terminal panel background                  |
| `--term-text`     | `#aaa8c8`                      | Terminal panel default text                |
| `--code-bg`       | `#04040a`                      | Code block background                      |
| `--grid-line`     | `rgba(124,92,255,.035)`        | Page grid line color                       |

## Color — light theme

Same names, recalibrated for contrast on a near-white page:

| Token             | Value                       |
| ----------------- | --------------------------- |
| `--bg`            | `#f5f4ff`                   |
| `--bg2`           | `#ffffff`                   |
| `--surface`       | `#ffffff`                   |
| `--text`          | `#0e0c1e`                   |
| `--primary`       | `#6642ee`                   |
| `--cyan`          | `#0088bb`                   |
| `--green`         | `#00aa55`                   |
| `--amber`         | `#cc8800`                   |
| `--danger`        | `#dd1144`                   |

(See `tokens.css` for the full list.)

## Semantic aliases (shadcn-compatible)

| Semantic                  | Maps to                |
| ------------------------- | ---------------------- |
| `--background`            | `--bg`                 |
| `--foreground`            | `--text`               |
| `--card`                  | `--surface`            |
| `--card-foreground`       | `--text`               |
| `--popover`               | `--bg2`                |
| `--popover-foreground`    | `--text`               |
| `--primary-foreground`    | `#ffffff`              |
| `--secondary`             | `--surface-2`          |
| `--secondary-foreground`  | `--text`               |
| `--muted-bg`              | `--surface-2`          |
| `--muted-foreground`      | `--muted`              |
| `--accent`                | `--cyan`               |
| `--accent-foreground`     | `#000` (dark) / `#fff` (light) |
| `--destructive`           | `--danger`             |
| `--destructive-foreground`| `#ffffff`              |
| `--input`                 | `--border`             |
| `--ring`                  | `--primary`            |

## Typography

| Token            | Stack                                              |
| ---------------- | -------------------------------------------------- |
| `--font-display` | `'Space Grotesk', system-ui, sans-serif`           |
| `--font-body`    | `'Inter', system-ui, sans-serif`                   |
| `--font-mono`    | `'JetBrains Mono', ui-monospace, monospace`        |
| `--font-pixel`   | `'VT323', ui-monospace, monospace`                 |

### Type scale

| Role        | Family         | Size                       | Weight | Line height |
| ----------- | -------------- | -------------------------- | ------ | ----------- |
| Display     | Space Grotesk  | `clamp(40px, 5.5vw, 86px)` | 700    | 1.05        |
| H2          | Space Grotesk  | `clamp(28px, 3.5vw, 52px)` | 700    | 1.05        |
| H3          | Space Grotesk  | 20px                       | 700    | 1.05        |
| H4          | Space Grotesk  | 15px                       | 700    | 1.05        |
| Body        | Inter          | 15px (default)             | 400    | 1.6         |
| Lead        | Inter          | 17px                       | 400    | 1.65        |
| Mono label  | JetBrains Mono | 10–12px, uppercase         | 600–700| 1           |
| Pixel       | VT323          | 17–34px                    | —      | 1           |

## Spacing

`--space-1` through `--space-20` step in 4/8/12/16/20/24/32/40/48/64/80px.
Use Tailwind's normal spacing utilities — they line up with these stops.

## Radius

`--radius: 0px`. Period. The system enforces this globally with
`border-radius: 0 !important` on `*, *::before, *::after`.

## Shadow / glow

| Token              | Value                                                                        |
| ------------------ | ---------------------------------------------------------------------------- |
| `--shadow-glow`    | `0 0 22px var(--primary-glow)`                                               |
| `--shadow-glow-sm` | `0 0 12px var(--primary-glow)`                                               |
| `--shadow-modal`   | `0 32px 80px rgba(0,0,0,.7), 0 0 0 1px var(--primary-soft), 0 0 40px var(--primary-glow)` |
| `--shadow-overlay` | `0 16px 40px rgba(0,0,0,.5), 0 0 0 1px var(--primary-soft)`                  |
| `--shadow-toast`   | `0 8px 24px rgba(0,0,0,.5), 0 0 0 1px var(--primary-soft)`                   |

Do not invent new shadows. Either pick one of these or omit the shadow.

## Motion

| Token             | Value                          |
| ----------------- | ------------------------------ |
| `--motion-fast`   | `80ms`                         |
| `--motion-normal` | `180ms` (default)              |
| `--motion-slow`   | `320ms`                        |
| `--ease-carmine`  | `cubic-bezier(.2, .8, .2, 1)`  |

## Z-index

| Token          | Value |
| -------------- | ----- |
| `--z-topbar`   | 50    |
| `--z-overlay`  | 60    |
| `--z-command`  | 70    |
| `--z-toast`    | 80    |
