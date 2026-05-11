# Design System Architecture

This document describes the source of truth, change flow, and where to find everything.

## Source of Truth (Priority Order)

1. **tokens/*.json** — Machine-readable design tokens (primary source)
2. **tokens/index.css** — CSS custom properties (generated from JSON)
3. **tokens/tailwind.tokens.ts** — Tailwind configuration bridge
4. **components/*.md** — Component contracts (purpose, states, API, a11y)
5. **patterns/*.md** — Reusable layout compositions
6. **carmine-ui-registry/registry/carmine/styles/*.css** — React/Tailwind-specific styles
7. **vue-registry/components/ui/*.vue** — Vue component implementations

## Change Flow

### 1. Adding/Modifying Tokens

Priority: JSON → CSS → Tailwind Bridge

```
tokens/colors.json (edit)
    ↓
tokens/typography.json (edit)
    ↓
tokens/index.css (reflect changes)
    ↓
tokens/tailwind.tokens.ts (update Tailwind bridge)
    ↓
carmine-ui-registry/registry/carmine/styles/tokens.css (sync with --ds- variables)
```

**Rule:** CSS custom properties must match token JSON values exactly.

### 2. Component Changes

If you change component API, states, or behavior:

```
carmine-ui-registry/registry/carmine/components/ui/ComponentName.tsx (edit)
    ↓
vue-registry/components/ui/ComponentName.vue (mirror changes)
    ↓
components/component-name.md (document changes)
```

**Rule:** React and Vue implementations must have identical API and prop names.

### 3. Pattern/Composition Changes

If you create a new layout pattern:

```
carmine-ui-registry/registry/carmine/blocks/PatternName.tsx (create)
    ↓
vue-registry/components/blocks/PatternName.vue (create mirror)
    ↓
patterns/pattern-name.md (document)
    ↓
examples/*.tsx or *.html (add example if needed)
```

## Naming Conventions

| Type | Format | Example | Note |
|------|--------|---------|------|
| JSON token keys | kebab-case | `"primary"`, `"text-soft"` | All lowercase |
| CSS variables | `--ds-<category>-<name>` | `--ds-primary`, `--ds-text-soft` | Consistent prefix |
| Component names (React) | PascalCase | `Button`, `CardHeader` | Standard React convention |
| Component names (Vue) | PascalCase | `Button.vue`, `CardHeader.vue` | SFC naming |
| Component files | kebab-case in folders | `button.tsx`, `card.md` | Lowercase for readability |
| Props | camelCase | `variant`, `loading`, `asChild` | Same in both React & Vue |
| Variants | kebab-case | `"terminal"`, `"destructive"` | Inside variant props |
| Event names (Vue) | kebab-case | `@click-outside`, `@state-change` | Vue convention |

## Token Semantics

**Prefer semantic over literal:**

```tsx
// ❌ Bad
backgroundColor: var(--ds-surface-3)  // What is surface-3?

// ✅ Good
backgroundColor: var(--ds-card)  // Card background, clear intent
```

**Color tokens map:**
```
--ds-background    → Main background
--ds-foreground    → Main text
--ds-card          → Card/elevated surface
--ds-primary       → Brand primary action
--ds-accent        → Secondary accent (cyan)
--ds-destructive   → Dangerous actions (delete, danger)
```

## Directory Reference

### Core
- [`/tokens`](./tokens) — JSON token definitions + CSS variables + Tailwind bridge
- [`/BRAND.md`](./BRAND.md) — Brand guidelines and visual language

### Documentation
- [`/components`](./components) — Component specifications and contracts
- [`/patterns`](./patterns) — Design patterns and layout recipes
- [`/prompts`](./prompts) — AI agent prompts for automation

### React Implementation
- [`/carmine-ui-registry`](./carmine-ui-registry) — shadcn-compatible registry
  - [`/registry/carmine/components/ui`](./carmine-ui-registry/registry/carmine/components/ui) — UI primitives
  - [`/registry/carmine/components/blocks`](./carmine-ui-registry/registry/carmine/components/blocks) — Composite blocks
  - [`/registry/carmine/styles`](./carmine-ui-registry/registry/carmine/styles) — CSS (tokens, animations, globals)
  - [`/registry/carmine/lib`](./carmine-ui-registry/registry/carmine/lib) — Utilities (cn, utils)

### Vue Implementation
- [`/vue-registry`](./vue-registry) — Vue 3 + Nuxt-ready components
  - [`/components/ui`](./vue-registry/components/ui) — UI primitives (Button, Badge, Card, Input, Dialog, Tabs, DropdownMenu, Tooltip)
  - [`/components/blocks`](./vue-registry/components/blocks) — Composite blocks (CommandPanel, SkillsGrid)
  - [`/composables`](./vue-registry/composables) — Vue composition functions (useCarmineTheme)
  - [`/lib`](./vue-registry/lib) — Utilities & types

### Examples
- [`/examples`](./examples) — Runnable code examples (HTML, React TSX)

## Component Implementation Rules

### Accessibility (WCAG 2.1 AA minimum)

- [ ] All interactive elements are keyboard accessible
- [ ] Focus management: focus-visible styling on all buttons/inputs
- [ ] ARIA labels: `aria-label`, `aria-describedby`, `aria-expanded` where needed
- [ ] Semantic HTML: `<button>` for buttons, `<input>` for inputs, `<dialog>` for modals
- [ ] Motion: All animations must respect `prefers-reduced-motion`
- [ ] Color contrast: Text must meet AA standard (4.5:1 for normal, 3:1 for large)

### Style Layer

- ✅ CSS custom properties for colors, spacing, motion
- ✅ Tailwind utility classes for responsive design
- ✅ `border-radius: 0px` enforced everywhere
- ❌ Hardcoded hex colors (use CSS variables)
- ❌ Arbitrary pixel values (use tokens)
- ❌ `!important` (unless explicitly unavoidable)

### Component API

- ✅ TypeScript with strict mode enabled
- ✅ Props interface for type safety
- ✅ Sensible defaults (most components work without props)
- ✅ `forwardRef` on elements that need DOM access
- ✅ `displayName` on every component
- ❌ Prop drilling (use slots/composition instead)
- ❌ Global state dependencies (components must be portable)

## Testing & Verification

Before considering a component "done":

1. **Visual**: Both dark and light themes render correctly
2. **Interaction**: Keyboard navigation, focus states, state management
3. **Accessibility**: Browser DevTools audit (Lighthouse), manual screen reader test
4. **Documentation**: Component spec in `/components/` is complete and accurate
5. **Implementation**: React version compiles, Vue version compiles

