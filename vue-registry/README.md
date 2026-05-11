# Carmine Vue Registry

Vue 3 / Nuxt component collection for Akarmain design system. 

**Status:** UI primitives and composite blocks are ready for copy-paste, subtree, or workspace integration into Vue 3 + Nuxt projects.

---

## Quick Start

### Option 1: Copy Components (Recommended)

```bash
# Copy into your project
cp -r vue-registry/components ./src/components/carmine
cp -r vue-registry/composables ./src/composables
cp -r vue-registry/lib ./src/lib/carmine
cp -r vue-registry/styles ./src/assets/carmine
```

### Option 2: Git Subtree (Monorepo)

```bash
git subtree add --prefix packages/carmine-vue \
  https://github.com/akarmain/desian-system.git main --squash
```

### Option 3: Workspace Package

```bash
npm install @akarmain/carmine-vue --workspace packages/carmine-vue
```

Then import from one package entry:

```ts
import { Button, FullLandingPage, useCarmineTheme } from '@akarmain/carmine-vue'
import '@akarmain/carmine-vue/styles/globals.css'
```

---

## Setup in Nuxt

### 1. Install Reka UI

```bash
npm install reka-ui
```

### 2. Configure Tailwind

```ts
// tailwind.config.ts
import { dsTailwindExtend } from '../tokens/tailwind.tokens'

export default {
  content: [
    './src/**/*.{vue,ts}',
    './components/**/*.vue',
  ],
  theme: {
    extend: dsTailwindExtend(),
  },
}
```

### 3. Add CSS

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: [
    '~/assets/carmine/tokens.css',
    '~/assets/carmine/animations.css',
    '~/assets/carmine/globals.css',
  ],
})
```

Copy CSS files from `vue-registry/styles/` to your project.

### 4. Use Components

```vue
<template>
  <Button variant="default" @click="handleClick">Click me</Button>
</template>

<script setup lang="ts">
// SFC files → default import
import Button from '@/components/carmine/ui/Button.vue'

const handleClick = () => console.log('clicked')
</script>
```

---

## Component Structure & Imports

```
components/
├── ui/
│   ├── Button.vue            default import  → import Button from '…/Button.vue'
│   ├── Badge.vue             default import  → import Badge from '…/Badge.vue'
│   ├── Card.vue              default import  → import Card from '…/Card.vue'
│   ├── CardHeader.vue        default import
│   ├── CardTitle.vue         default import  (prop: as="h1|h2|h3|h4")
│   ├── CardDescription.vue   default import
│   ├── CardContent.vue       default import
│   ├── CardFooter.vue        default import
│   ├── Input.vue             default import  → import Input from '…/Input.vue'
│   ├── Tooltip.vue           default import  → import Tooltip from '…/Tooltip.vue'
│   │
│   ├── dialog.ts             barrel → import { Dialog, DialogTrigger, DialogContent,
│   │   dialog/               │         DialogHeader, DialogFooter, DialogTitle,
│   │   ├── DialogContent.vue │         DialogDescription, DialogClose }
│   │   ├── DialogHeader.vue  │         from '…/dialog'
│   │   ├── DialogFooter.vue  │
│   │   ├── DialogTitle.vue   │
│   │   └── DialogDescription.vue
│   │
│   ├── tabs.ts               barrel → import { Tabs, TabsList, TabsTrigger, TabsContent }
│   │   tabs/                 │         from '…/tabs'
│   │   ├── TabsList.vue      │
│   │   ├── TabsTrigger.vue   │
│   │   └── TabsContent.vue   │
│   │
│   └── dropdown-menu.ts      barrel → import { DropdownMenu, DropdownMenuTrigger,
│       dropdown/             │         DropdownMenuContent, DropdownMenuItem,
│       ├── DropdownMenuContent.vue   DropdownMenuLabel, DropdownMenuSeparator }
│       ├── DropdownMenuItem.vue      from '…/dropdown-menu'
│       ├── DropdownMenuLabel.vue
│       └── DropdownMenuSeparator.vue
│
└── blocks/
    ├── CommandPanel.vue
    ├── ContactConsole.vue
    ├── FullLandingPage.vue
    ├── HeroTerminal.vue
    ├── ProjectCard.vue
    └── SkillsGrid.vue
```

All listed Vue components are ready.

---

## Component Examples

### Button

```vue
<template>
  <div class="space-y-4">
    <!-- Variants -->
    <Button variant="default">Default</Button>
    <Button variant="terminal">Terminal</Button>
    <Button variant="destructive">Delete</Button>

    <!-- Sizes -->
    <Button size="sm">Small</Button>
    <Button size="lg">Large</Button>

    <!-- Loading -->
    <Button :loading="isLoading">Saving...</Button>

    <!-- With slots -->
    <Button>
      <template #left>🚀</template>
      Launch
    </Button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/carmine/ui/Button.vue'

const isLoading = ref(false)
</script>
```

### Input with Label

```vue
<template>
  <div class="space-y-2">
    <label for="email" class="text-sm font-medium">Email</label>
    <Input
      id="email"
      v-model="email"
      type="email"
      placeholder="you@example.com"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Input from '@/components/carmine/ui/Input.vue'

const email = ref('')
</script>
```

### Card

```vue
<template>
  <Card variant="elevated">
    <CardHeader>
      <CardTitle>Settings</CardTitle>
      <CardDescription>Manage your account</CardDescription>
    </CardHeader>
    <CardContent>
      <p>Content goes here</p>
    </CardContent>
    <CardFooter>
      <Button variant="ghost">Cancel</Button>
      <Button>Save</Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import Card from '@/components/carmine/ui/Card.vue'
import CardHeader from '@/components/carmine/ui/CardHeader.vue'
import CardTitle from '@/components/carmine/ui/CardTitle.vue'
import CardDescription from '@/components/carmine/ui/CardDescription.vue'
import CardContent from '@/components/carmine/ui/CardContent.vue'
import CardFooter from '@/components/carmine/ui/CardFooter.vue'
import Button from '@/components/carmine/ui/Button.vue'
</script>
```

### Dialog

```vue
<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button>Open Dialog</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Confirm Action</DialogTitle>
      </DialogHeader>
      <p>Are you sure?</p>
      <DialogFooter>
        <DialogClose as-child>
          <Button variant="ghost">Cancel</Button>
        </DialogClose>
        <Button>Confirm</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
// Compound components → import from barrel .ts, not from .vue
import { Dialog, DialogTrigger, DialogContent, DialogHeader,
         DialogTitle, DialogFooter, DialogClose } from '@/components/carmine/ui/dialog'
import Button from '@/components/carmine/ui/Button.vue'
</script>
```

### Theme Switching

```vue
<template>
  <button @click="toggleTheme">
    Switch to {{ isDark ? 'Light' : 'Dark' }} Mode
  </button>
</template>

<script setup lang="ts">
import { useCarmineTheme } from '@/composables/useCarmineTheme'

const { theme, isDark, toggleTheme } = useCarmineTheme()
</script>
```

---

## Architecture Decisions

### Why Copy-Paste?

Like shadcn/ui, this registry is designed for copy-paste integration, not NPM packages. Benefits:

- ✅ Zero vendor lock-in
- ✅ Full control over component code
- ✅ Easy customization
- ✅ No version conflicts
- ✅ Simple SSR (no package config issues)

### Reka UI Choice

[Reka UI](https://www.reka-ui.com/) is used for headless components (Dialog, Tabs, DropdownMenu, Tooltip) because:

- Radix UI-compatible API (Vue equivalent)
- Full accessibility built-in (WCAG 2.1 AA)
- Keyboard navigation (arrows, enter, escape, etc.)
- Focus management
- Open source and Vue-native

### CSS Strategy

All styling uses CSS variables from `tokens/index.css`. No component files contain hardcoded colors or spacing.

```vue
<!-- ❌ Bad -->
<div style="background: #7c5cff; padding: 16px;">

<!-- ✅ Good -->
<div style="background: var(--ds-primary); padding: var(--ds-space-4);">
```

---

## Accessibility

All components meet WCAG 2.1 AA standards:

- ✅ Keyboard navigation
- ✅ Screen reader support (ARIA)
- ✅ Color contrast
- ✅ Focus management
- ✅ Motion (respects prefers-reduced-motion)

---

## Development

### Type Checking

```bash
npx vue-tsc --noEmit
```

### Testing (Vitest)

```bash
npm run test
```

### Build for Production

```bash
npm run build
```

---

## Roadmap

### Phase 1 (Current) ✅
- [x] Button, Badge, Card, Input (basic UI)
- [x] Tabs, Dialog, DropdownMenu, Tooltip (compound)
- [x] CommandPanel, SkillsGrid, HeroTerminal, ProjectCard, ContactConsole, FullLandingPage (blocks)
- [x] useCarmineTheme (theme switching)

### Phase 2 (Q2 2026)
- [ ] Select, Textarea components
- [ ] Toast notifications

### Phase 3 (Q3 2026)
- [ ] Data Table component
- [ ] Form helpers & validation
- [ ] Advanced patterns

---

## Troubleshooting

### Styles not applying?

Ensure CSS files are imported in `nuxt.config.ts`:

```ts
css: [
  '~/path/to/tokens.css',
  '~/path/to/animations.css',
  '~/path/to/globals.css',
]
```

### Dark mode not working?

Check that `data-theme` attribute is set on `<html>`:

```vue
<script setup>
import { useCarmineTheme } from '@/composables/useCarmineTheme'
const { theme } = useCarmineTheme()
// Theme is automatically applied to document.documentElement
</script>
```

### Component not found?

Make sure path alias is configured in `nuxt.config.ts`:

```ts
alias: {
  '@': fileURLToPath(new URL('./src', import.meta.url))
}
```

---

## Related

- [Carmine React Registry](../carmine-ui-registry/) — React version
- [Design System Docs](../) — Main documentation
- [Reka UI Docs](https://www.reka-ui.com/) — Headless component library
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Vue 3 Docs](https://vuejs.org/) — Framework documentation

---

## License

MIT – Use freely in personal and commercial projects.
