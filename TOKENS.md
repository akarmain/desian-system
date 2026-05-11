# Design Tokens Reference

Design tokens are the atomic units of the design system: colors, typography, spacing, timing, and shadows.

## Core Principles

1. **Semantic over literal:** Token names describe *intent* (e.g., `--ds-primary`), not *color* (e.g., `#7c5cff`)
2. **Scale-based:** Spacing and typography use predefined scales, never arbitrary values
3. **Single source:** All CSS variables derive from `tokens/*.json`
4. **Dark-first:** Default theme is dark; light theme is variation

## File Structure

```
tokens/
├── colors.json           # Color palettes (dark + light)
├── typography.json       # Font families, weights, sizes
├── spacing.json          # Spacing scale
├── radius.json           # Border radius values
├── shadows.json          # Shadow definitions
├── motion.json           # Animation timing
├── index.css             # CSS custom properties (compiled)
└── tailwind.tokens.ts    # Tailwind bridge (generated)
```

---

## Color Tokens

**Files:** `tokens/colors.json` → `tokens/index.css`

### Dark Theme (Primary)

| Category | Token | Value | Use |
|----------|-------|-------|-----|
| **Surfaces** | `--ds-bg` | `#07070c` | Page background |
| | `--ds-bg2` | `#0c0c14` | Popover, dropdown |
| | `--ds-surface` | `#0f0f1a` | Card, elevated |
| | `--ds-surface-2` | `#151525` | Subtle raised |
| | `--ds-surface-3` | `#1c1c30` | Skeleton, placeholder |
| **Text** | `--ds-text` | `#eeeaff` | Body, primary |
| | `--ds-text-soft` | `#bbb6d4` | Secondary |
| | `--ds-muted` | `#706c88` | Tertiary, disabled |
| | `--ds-subtle` | `#3f3c55` | Hint text |
| **Borders** | `--ds-border` | `#1e1e34` | Input border |
| | `--ds-border-hi` | `#30305a` | Strong border |
| **Brand** | `--ds-primary` | `#7c5cff` | Buttons, links (violet) |
| | `--ds-cyan` | `#00e5ff` | Accent, highlights |
| | `--ds-green` | `#00ff88` | Success states |
| | `--ds-amber` | `#ffb800` | Warning states |
| | `--ds-danger` | `#ff3b5c` | Error, destructive |
| **Variants** | `--ds-primary-soft` | `rgba(124, 92, 255, .12)` | Soft background |
| | `--ds-primary-glow` | `rgba(124, 92, 255, .4)` | Glow/shadow |

### Light Theme

Same tokens with light-optimized values:

| Category | Dark | Light |
|----------|------|-------|
| Background | `#07070c` | `#f5f4ff` |
| Text | `#eeeaff` | `#0e0c1e` |
| Primary | `#7c5cff` | `#6642ee` |
| Border | `#1e1e34` | `#d4d0ea` |

**Switching themes:**

```html
<!-- Dark (default) -->
<html>

<!-- Light -->
<html data-theme="light">
<html class="light">  <!-- Alternative -->
```

### Semantic Aliases

| Alias | Maps To | Purpose |
|-------|---------|---------|
| `--ds-background` | `--ds-bg` | Page/body background |
| `--ds-foreground` | `--ds-text` | Text color |
| `--ds-card` | `--ds-surface` | Card background |
| `--ds-ring` | `--ds-primary` | Focus outline |

**Usage in components:**

```css
/* ✅ Semantic */
.button {
  background-color: var(--ds-primary);
  color: var(--ds-primary-foreground);
}

/* ❌ Overly specific */
.button {
  background-color: var(--ds-primary);
  color: #ffffff;  /* Don't hardcode */
}
```

---

## Typography Tokens

**Files:** `tokens/typography.json` → `tokens/index.css`

### Font Families

| Token | Font | Use Case | Fallback |
|-------|------|----------|----------|
| `--ds-font-display` | Space Grotesk | Page titles, headings | system-ui, sans-serif |
| `--ds-font-body` | Inter | Body text, default | system-ui, sans-serif |
| `--ds-font-mono` | JetBrains Mono | Code, technical | ui-monospace, monospace |
| `--ds-font-pixel` | VT323 | Terminal UI only | ui-monospace, monospace |

**Example:**

```css
h1 {
  font-family: var(--ds-font-display);
  font-size: 30px;
  font-weight: 700;
}

code {
  font-family: var(--ds-font-mono);
  font-size: 14px;
}
```

### Font Sizes

Standard typography scale (pixels):

```
--ds-text-xs:  12px
--ds-text-sm:  14px
--ds-text-md:  16px (body default)
--ds-text-lg:  18px
--ds-text-xl:  20px
--ds-text-2xl: 24px
--ds-text-3xl: 30px
```

### Font Weights

```
400 (regular)
500 (medium)
600 (semibold)
700 (bold)
```

### Line Heights

```
tight:   1.2  (headings)
normal:  1.5  (body)
relaxed: 1.7  (long-form text)
```

---

## Spacing Tokens

**Files:** `tokens/spacing.json` → `tokens/index.css`

Consistent 4px baseline. **Never use arbitrary pixel values.**

```
--ds-space-1:  4px
--ds-space-2:  8px
--ds-space-3:  12px
--ds-space-4:  16px
--ds-space-5:  20px
--ds-space-6:  24px
--ds-space-8:  32px
--ds-space-10: 40px
--ds-space-12: 48px
--ds-space-16: 64px
--ds-space-20: 80px
```

**Usage guidelines:**

| Scenario | Token | Example |
|----------|-------|---------|
| Tight spacing | `--ds-space-1` to `--ds-space-2` | Inline icon+label |
| Component padding | `--ds-space-3` to `--ds-space-4` | Button padding |
| Section margin | `--ds-space-6` to `--ds-space-8` | Section gaps |
| Large sections | `--ds-space-12` to `--ds-space-20` | Page sections |

**React:**

```tsx
<div style={{ padding: 'var(--ds-space-4)', gap: 'var(--ds-space-3)' }}>
```

**Vue:**

```vue
<div :style="{ padding: 'var(--ds-space-4)', gap: 'var(--ds-space-3)' }">
```

---

## Radius Tokens

**File:** `tokens/radius.json`

Zero-radius policy (sharp, technical aesthetic):

```
--ds-radius: 0px (default)
-- ds-radius-full: 9999px (pill shapes only)
```

**Global enforcement:**

```css
* {
  border-radius: 0px !important;
}

/* Exception */
.pill {
  border-radius: 9999px;
}
```

---

## Shadow Tokens

**Files:** `tokens/shadows.json` → `tokens/index.css`

| Token | Dark Value | Light Value | Use |
|-------|-----------|------------|-----|
| `--ds-shadow-glow` | `0 0 22px rgba(124, 92, 255, .4)` | Glow effect | Highlights, glowing elements |
| `--ds-shadow-glow-sm` | `0 0 12px rgba(124, 92, 255, .4)` | Small glow | Subtle emphasis |
| `--ds-shadow-modal` | Multi-layer | Multi-layer | Modal backgrounds |
| `--ds-shadow-overlay` | Multi-layer | Multi-layer | Dropdowns, tooltips |
| `--ds-shadow-toast` | Multi-layer | Multi-layer | Notifications |

**Usage:**

```css
.card {
  box-shadow: var(--ds-shadow-overlay);
}

.modal {
  box-shadow: var(--ds-shadow-modal);
}
```

---

## Motion Tokens

**File:** `tokens/motion.json`

Three timing tiers for consistent interaction rhythm:

### Duration

```
--ds-motion-fast:   80ms  (immediate feedback)
--ds-motion-normal: 180ms (default transitions)
--ds-motion-slow:   320ms (intro animations)
```

### Easing

```
--ds-ease-carmine: cubic-bezier(.2, .8, .2, 1)  (custom easing)
```

**Usage:**

```css
.button {
  transition: background-color var(--ds-motion-normal) var(--ds-ease-carmine);
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Z-Index Tokens

**File:** `tokens/index.css`

Stacking context scale (prevent z-index wars):

```
--ds-z-topbar:  50  (navbar, persistent UI)
--ds-z-overlay: 60  (dropdowns, popovers)
--ds-z-command: 70  (command palette, search)
--ds-z-toast:   80  (notifications, alerts)
```

**Usage:**

```css
.navbar {
  z-index: var(--ds-z-topbar);
}

.modal {
  z-index: var(--ds-z-overlay);
}
```

---

## Updating Tokens

### Adding a New Token

1. Add to appropriate `tokens/*.json` file
2. Run generator (if using Figma/design tool plugin)
3. Verify output in `tokens/index.css`
4. Update `TOKENS.md` with documentation
5. Announce change in `CHANGELOG.md`

### Breaking Changes

Renaming or removing a token is a MAJOR version bump. Search all components first.

### Synchronization

React and Vue must use identical token names. The system is framework-agnostic at the token layer.

---

## Token Usage in Production

### CSS Variables (Recommended)

```css
.component {
  background-color: var(--ds-surface);
  color: var(--ds-text);
  border: 1px solid var(--ds-border);
  padding: var(--ds-space-4);
  transition: all var(--ds-motion-normal) var(--ds-ease-carmine);
}
```

### Tailwind CSS

```tsx
<div className="bg-background text-foreground border border-input p-4">
  Content
</div>
```

Tokens are automatically available in Tailwind (via `tailwind.tokens.ts`).

### JavaScript

```ts
const spacing = getComputedStyle(document.documentElement).getPropertyValue('--ds-space-4')
```

---

## See Also

- [BRAND.md](./BRAND.md) — Visual language and brand guidelines
- [DESIGN.md](./DESIGN.md) — Architecture and change flow
- [tokens/](./tokens) — Source files
- [carmine-ui-registry/registry/carmine/styles/](./carmine-ui-registry/registry/carmine/styles/) — Compiled styles

