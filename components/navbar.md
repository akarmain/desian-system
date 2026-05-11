# Navbar / Navigation Component

Top navigation bar containing logo, main navigation links, and user actions. Adapts to mobile with collapsible menu.

## Purpose

- **Main navigation:** Site sections and pages
- **Branding:** Logo and company name
- **User actions:** Login, account menu, settings
- **Search:** Optional search bar
- **Mobile menu:** Collapse to hamburger on small screens

## Structure

```
Navbar
├── Logo / Brand
├── Nav Links (Sections)
├── Spacer
├── Actions (Primary CTA, Theme toggle, etc.)
└── User Menu (Account, Settings, Logout)
```

## React Usage

```tsx
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-border">
      {/* Logo */}
      <div className="text-xl font-bold">Akarmain</div>

      {/* Links (desktop only) */}
      <ul className="hidden md:flex gap-8">
        <li><a href="/docs">Docs</a></li>
        <li><a href="/components">Components</a></li>
        <li><a href="/blog">Blog</a></li>
      </ul>

      {/* Actions */}
      <div className="flex gap-2">
        <Button variant="ghost" size="sm">Sign In</Button>
        <Button size="sm">Get Started</Button>
      </div>

      {/* Mobile menu toggle (shown on mobile) */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={toggleMenu}
      >
        ☰
      </Button>
    </nav>
  )
}
```

## Vue Usage

```vue
<template>
  <nav class="flex items-center justify-between px-6 py-4 border-b border-border">
    <!-- Logo -->
    <div class="text-xl font-bold">Akarmain</div>

    <!-- Links (desktop only) -->
    <ul class="hidden md:flex gap-8">
      <li><a href="/docs">Docs</a></li>
      <li><a href="/components">Components</a></li>
      <li><a href="/blog">Blog</a></li>
    </ul>

    <!-- Actions -->
    <div class="flex gap-2">
      <Button variant="ghost" size="sm">Sign In</Button>
      <Button size="sm">Get Started</Button>
    </div>

    <!-- Mobile menu toggle -->
    <Button
      v-show="!isDesktop"
      variant="ghost"
      size="icon"
      @click="showMenu = !showMenu"
    >
      ☰
    </Button>

    <!-- Mobile menu (shown when isOpen) -->
    <div v-if="showMenu && !isDesktop" class="absolute top-full left-0 right-0 bg-bg p-4">
      <ul class="flex flex-col gap-4">
        <li><a href="/docs">Docs</a></li>
        <li><a href="/components">Components</a></li>
        <li><a href="/blog">Blog</a></li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Button } from '@/components/carmine/ui/Button.vue'

const showMenu = ref(false)
const isDesktop = computed(() => window.innerWidth >= 768)
</script>
```

## Accessibility

- ✅ **Semantic:** Use `<nav>` element
- ✅ **Link structure:** Proper `<a>` tags with `href`
- ✅ **Keyboard:** Tab navigation through all links and buttons
- ✅ **Focus:** Clear focus indicators on all interactive elements
- ✅ **Screen reader:** Nav landmark, link text descriptive
- ✅ **Mobile menu:** Proper ARIA attributes on toggle button

## When to Use

- ✅ Site-level navigation
- ✅ Top-level sections
- ✅ User account menu
- ✅ Primary CTAs
- ❌ Page-internal navigation → use sidebar
- ❌ Footer links → use footer section

## Responsive Behavior

| Screen | Layout | Menu |
|--------|--------|------|
| Desktop (768px+) | Horizontal, all links visible | Open always |
| Tablet (640-767px) | Compressed, fewer links | Hamburger menu |
| Mobile (<640px) | Logo + hamburger | Drawer/dropdown |

## Related Components

- **Button:** Navigation actions, CTAs
- **DropdownMenu:** User menu (Account, Logout)
- **Dialog/Drawer:** Mobile menu panel
- **Logo:** Brand element

## Changelog

- **v1.0.0:** Initial release with responsive design and mobile menu
