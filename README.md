# Akarmain Design System

A comprehensive, production-ready design system for modern web applications. Built with **React** and **Vue 3** support, featuring a distinctive technical aesthetic with dark-first color scheme, zero-radius design, and crisp terminal-inspired components.

Designed for startups, SaaS platforms, and technical-forward brands.

---

## Features

✨ **Framework-Agnostic Foundation**
- CSS-based design tokens (light + dark themes)
- No framework lock-in for styling layer

⚡ **Production-Ready Components**
- React: shadcn-compatible registry (copy-paste pattern)
- Vue 3: Nuxt-ready component collection
- Radix UI / Reka UI backends for accessibility

🎨 **Distinctive Design Language**
- Dark-first color palette with violet primary (#7C5CFF)
- Zero-radius policy (sharp, technical aesthetic)
- Motion system (fast/normal/slow + carmine easing)
- Terminal-inspired components and patterns

♿ **Accessibility First**
- WCAG 2.1 AA compliant components
- Keyboard navigation built-in
- `prefers-reduced-motion` support throughout

📦 **Tokens & Theming**
- Unified token system (colors, typography, spacing, motion, shadows)
- Dark/light theme switching via CSS variables
- Tailwind CSS integration
- JSON tokens for design tools

---

## Quick Start

### React with shadcn

Use the current `shadcn` CLI to add styles or components directly from the published registry item JSON:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/akarmain/desian-system/main/carmine-ui-registry/public/r/carmine-core.json
npx shadcn@latest add https://raw.githubusercontent.com/akarmain/desian-system/main/carmine-ui-registry/public/r/button.json
```

Available items: `carmine-core`, `button`, `badge`, `card`, `input`, `tabs`, `dialog`, `dropdown-menu`, `tooltip`, `hero-terminal`, `project-card`, `command-panel`, `skills-grid`, `contact-console`, `full-landing-page`.

**Setup:**
1. Initialize shadcn in your app: `npx shadcn@latest init`
2. Add the core style package:
   ```bash
   npx shadcn@latest add https://raw.githubusercontent.com/akarmain/desian-system/main/carmine-ui-registry/public/r/carmine-core.json
   ```
3. Import the generated global stylesheet in your app CSS:
   ```css
   @import "./styles/carmine/globals.css";
   ```
4. Import and use:
   ```tsx
   import { Button } from "@/components/ui/button"
   
   export default function App() {
     return <Button variant="terminal">Launch Terminal</Button>
   }
   ```

### Vue 3 + Nuxt

Use the Vue registry as source package in a workspace/subtree, or copy it into your project:

```bash
# Option 1: Copy components locally
cp -r vue-registry/components ./src/components/carmine
cp -r vue-registry/styles ./src/assets/carmine
cp -r vue-registry/composables ./src/composables
cp -r vue-registry/lib ./src/lib/carmine

# Option 2: Git subtree
git subtree add --prefix packages/carmine-vue https://github.com/akarmain/desian-system.git main --squash
```

**Setup in Nuxt:**
```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: [
    '~/assets/carmine/tokens.css',
    '~/assets/carmine/animations.css',
    '~/assets/carmine/globals.css'
  ],
  tailwindCss: {
    exposeConfig: true,
    viewer: false
  }
})
```

**Usage in Vue:**
```vue
<template>
  <Button variant="terminal" @click="handleClick">
    Launch Terminal
  </Button>
</template>

<script setup lang="ts">
import Button from '@/components/carmine/ui/Button.vue'

const handleClick = () => {
  console.log('clicked')
}
</script>
```

---

## Design Principles

### 1. Dark-First
The system ships with dark mode as the primary theme. Light mode is available through CSS data-attributes:

```html
<!-- Dark mode (default) -->
<html>

<!-- Light mode -->
<html data-theme="light">

<!-- Automatic (respects system preference) -->
<script>
  if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.documentElement.setAttribute('data-theme', 'light')
  }
</script>
```

### 2. Zero-Radius
All components enforce `border-radius: 0px` by default. This sharp, technical aesthetic is core to the brand:

```css
/* Global policy */
* {
  border-radius: 0px !important;
}

/* Exception: pill shapes */
.pill {
  border-radius: 9999px;
}
```

### 3. Motion System
Three timing tiers + custom easing for consistent animation:

```css
--ds-motion-fast: 80ms;      /* UI feedback, small interactions */
--ds-motion-normal: 180ms;   /* Medium transitions (default) */
--ds-motion-slow: 320ms;     /* Intro animations, page transitions */
--ds-ease-carmine: cubic-bezier(.2, .8, .2, 1);  /* Custom easing */
```

### 4. Technical Aesthetic
Terminal-inspired components, grid backgrounds, and CRT effects. Typography layers:
- **Space Grotesk**: Headings (display)
- **Inter**: Body text (sans)
- **JetBrains Mono**: Code (mono)
- **VT323**: Terminal UI (pixel)

---

## Repository Structure

```
akarmain-design-system/
│
├── README.md                          # This file
├── BRAND.md                           # Brand guidelines
├── DESIGN.md                          # Design system principles
├── TOKENS.md                          # Token documentation
├── AGENTS.md                          # AI agent guidelines
│
├── tokens/                            # Design tokens (source of truth)
│   ├── colors.json                    # Dark/light color palettes
│   ├── typography.json                # Font families (display, body, mono, pixel)
│   ├── spacing.json                   # Spacing scale
│   ├── radius.json                    # Border radius values
│   ├── shadows.json                   # Shadow definitions
│   ├── motion.json                    # Animation timing
│   ├── index.css                      # CSS variables (dark + light themes)
│   └── tailwind.tokens.ts             # Tailwind CSS bridge
│
├── components/                        # Component documentation
│   ├── button.md                      # Button component specs
│   ├── badge.md                       # Badge component specs
│   ├── card.md                        # Card component specs
│   ├── input.md                       # Input component specs
│   ├── modal.md                       # Modal component specs
│   ├── navbar.md                      # Navbar component specs
│   └── project-card.md                # Project card component specs
│
├── patterns/                          # Design patterns & layouts
│   ├── landing-page.md                # Landing page layout
│   ├── portfolio-page.md              # Portfolio page layout
│   ├── pricing-section.md             # Pricing section pattern
│   ├── project-showcase.md            # Project showcase pattern
│   └── terminal-block.md              # Terminal block pattern
│
├── prompts/                           # AI agent prompts
│   ├── build-page.md                  # Prompt: Build a page
│   ├── create-component.md            # Prompt: Create a component
│   ├── refactor-to-style.md           # Prompt: Apply design system
│   └── review-ui.md                   # Prompt: Review UI
│
├── examples/                          # Code examples
│   ├── hero-section.html              # HTML + CSS example
│   ├── project-card.tsx               # React component example
│   └── terminal-card.tsx              # React component example
│
├── carmine-ui-registry/               # React components (shadcn registry)
│   ├── registry.json                  # Registry manifest
│   ├── package.json                   # React dependencies
│   └── registry/carmine/
│       ├── components/ui/             # UI primitives (Button, Card, Input, etc.)
│       ├── components/blocks/         # Composite blocks (Hero, ProjectCard, etc.)
│       ├── styles/                    # tokens.css, animations.css, globals.css
│       ├── lib/                       # Utilities (cn(), utils)
│       └── docs/                      # Component documentation
│
└── vue-registry/                      # Vue 3 components (copy-friendly)
    ├── README.md                      # Vue-specific setup
    ├── package.json                   # Vue dependencies
    ├── lib/
    │   ├── utils.ts                   # Utilities
    │   └── types.ts                   # TypeScript interfaces
    ├── composables/
    │   └── useCarmineTheme.ts        # Theme switching
    └── components/
        ├── ui/                        # UI primitives
        │   ├── Button.vue
        │   ├── Badge.vue
        │   ├── Card.vue (+ subcomponents)
        │   ├── Input.vue
        │   ├── Dialog.vue
        │   ├── Tabs.vue
        │   ├── DropdownMenu.vue
        │   └── Tooltip.vue
        └── blocks/                    # Composite blocks
            ├── CommandPanel.vue
            ├── ContactConsole.vue
            ├── FullLandingPage.vue
            ├── HeroTerminal.vue
            ├── ProjectCard.vue
            └── SkillsGrid.vue
```

---

## Using Tokens in Production

### CSS Variables (Recommended)

```css
.card {
  background-color: var(--ds-surface);
  color: var(--ds-text);
  border: 1px solid var(--ds-border);
  border-radius: var(--ds-radius);
  padding: var(--ds-space-4);
  box-shadow: var(--ds-shadow-modal);
  transition: background-color var(--ds-motion-normal) var(--ds-ease-carmine);
}
```

### Tailwind CSS

```bash
# Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

# Configure tailwind.config.ts
import { dsTailwindExtend } from './tokens/tailwind.tokens'

export default {
  content: ['./src/**/*.{tsx,ts,vue}'],
  theme: {
    extend: dsTailwindExtend(),
  },
}
```

```tsx
// Use Tailwind classes
<div className="bg-background text-foreground border border-input rounded-none shadow-modal">
  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
    Sign Up
  </Button>
</div>
```

### Theme Switching

**React:**
```tsx
import { useEffect, useState } from 'react'

function ThemeToggle() {
  const [theme, setTheme] = useState('dark')
  
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }
  
  return <button onClick={toggleTheme}>Toggle to {theme === 'dark' ? 'Light' : 'Dark'}</button>
}
```

**Vue:**
```vue
<script setup lang="ts">
import { useCarmineTheme } from '@/composables/useCarmineTheme'

const { theme, toggleTheme } = useCarmineTheme()
</script>

<template>
  <button @click="toggleTheme">
    Toggle to {{ theme === 'dark' ? 'Light' : 'Dark' }}
  </button>
</template>
```

---

## Components Reference

### UI Primitives

| Component | React | Vue | Status | Notes |
|-----------|-------|-----|--------|-------|
| Button | ✅ | ✅ | Production | 6 variants, 4 sizes, loading state |
| Badge | ✅ | ✅ | Production | 8 variants (semantic + accent) |
| Card | ✅ | ✅ | Production | 4 variants (default, glass, terminal, elevated) |
| Input | ✅ | ✅ | Production | 3 variants (default, command, search) |
| Tabs | ✅ | ✅ | Production | Keyboard navigation, Reka/Radix backed |
| Dialog | ✅ | ✅ | Production | Modal with focus management |
| DropdownMenu | ✅ | ✅ | Production | Action list with keyboard nav |
| Tooltip | ✅ | ✅ | Production | Hover + focus with auto-flip |

### Composite Blocks

| Block | React | Vue | Notes |
|-------|-------|-----|-------|
| HeroTerminal | ✅ | ✅ | Hero section with terminal panel |
| ProjectCard | ✅ | ✅ | Project showcase card |
| CommandPanel | ✅ | ✅ | Reusable terminal widget |
| SkillsGrid | ✅ | ✅ | Grid layout with border dividers |
| ContactConsole | ✅ | ✅ | Form + terminal feedback |
| FullLandingPage | ✅ | ✅ | Complete page composition |

**Legend:** ✅ Ready · 🚧 In Progress · ❌ Not Started

---

## Roadmap

### Phase 1: Foundation ✅ (Current)
- [x] React registry (shadcn-compatible)
- [x] Design tokens (colors, typography, motion)
- [x] Vue 3 primitives and blocks
- [x] Accessibility (WCAG 2.1 AA)

### Phase 2: Completeness (Q2 2026)
- [ ] Select & Textarea components (React + Vue)
- [ ] Toast/Notification system
- [ ] Form composition library
- [ ] Data Table component

### Phase 3: Tooling (Q3 2026)
- [ ] Storybook documentation site
- [ ] Design token generator (Figma → CSS)
- [ ] Theme generator (customizable brand colors)
- [ ] Component audit / testing

### Phase 4: Community (Q4 2026)
- [ ] npm package publication
- [ ] Community contributions workflow
- [ ] Plugin ecosystem (custom blocks)
- [ ] Use case templates (SaaS, Agency, Portfolio)

---

## Development

### Working with React Components

All React components follow the shadcn pattern:

```bash
# Build registry manifests
npm --prefix carmine-ui-registry run registry:build

# View output
ls carmine-ui-registry/public/r/
```

**Component structure:**
```tsx
// components/ui/button.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-none text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        // ... more variants
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        // ... more sizes
      },
    },
  }
)
```

### Working with Vue Components

**Composition API is standard.** Use `<script setup>`:

```vue
<template>
  <button :class="buttonClass" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md'
})

const buttonClass = computed(() => {
  // variant + size classes
})
</script>
```

### CSS Variables in Components

Never hardcode colors. Use CSS variables:

```tsx
// ❌ Bad
const styles = { backgroundColor: '#7c5cff' }

// ✅ Good
const styles = { backgroundColor: 'var(--ds-primary)' }
// Or in CSS:
.button-primary {
  background-color: var(--ds-primary);
}
```

### Testing

No centralized test suite yet (WIP for Phase 3). For now:
- Manual testing in `index.html`
- Browser DevTools for accessibility audit
- Lighthouse for performance

---

## Contributing

This is a personal design system for Akarmain projects. External contributions welcome for:
- Bug fixes and accessibility improvements
- Documentation enhancements
- Component additions (follow existing patterns)

**Before submitting:**
1. Read `AGENTS.md` (AI guidelines apply to humans too)
2. Check existing components for patterns
3. Test in both React and Vue contexts
4. Verify dark + light theme rendering

---

## License

MIT – Use freely in personal and commercial projects.

---

## Support & Feedback

- 📧 Issues: [GitHub Issues](https://github.com/akarmain/desian-system/issues)
- 🐦 Twitter: [@akarmain](https://twitter.com/akarmain)
- 💬 Discussions: [GitHub Discussions](https://github.com/akarmain/desian-system/discussions)

---

**Built with care for technical teams.**
