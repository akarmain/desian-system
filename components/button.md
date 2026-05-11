# Button Component

Primary interactive element for actions, form submission, and navigation.

## Purpose

- **Action trigger:** Save, submit, delete, publish
- **Navigation:** Internal links, external navigation
- **Form control:** Submit/reset buttons
- **Call-to-action:** Primary action on page

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'terminal' \| 'ghost' \| 'outline' \| 'destructive' \| 'accent'` | `'default'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | Padding and text size |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `disabled` | `boolean` | `false` | Disables interaction and styling |
| `loading` | `boolean` | `false` | Shows spinner, disables interaction |
| `leftIcon` | `ReactNode \| Vue slot` | — | Icon before text |
| `rightIcon` | `ReactNode \| Vue slot` | — | Icon after text |
| `asChild` | `boolean` (React only) | `false` | Renders as child component (Radix pattern) |

## Variants

| Variant | Use Case | Example |
|---------|----------|---------|
| `default` | Primary brand action | "Save", "Continue", "Submit" |
| `terminal` | Technical/code-like action | "Execute", "Deploy", "Run" |
| `ghost` | Subtle, secondary action | "Skip", "Cancel", "Learn more" |
| `outline` | Alternative primary action | "Preview", "View details" |
| `destructive` | Dangerous action | "Delete", "Remove", "Clear all" |
| `accent` | Complementary action | "Star", "Share", "Fork" |

## Sizes

| Size | Height | Padding | Font | Use Case |
|------|--------|---------|------|----------|
| `sm` | 28px | 8px 12px | 13px | Inline, compact |
| `md` | 38px | 10px 16px | 14px | Standard (default) |
| `lg` | 48px | 12px 20px | 16px | Hero, prominent |
| `icon` | 38px | 8px | — | Icon-only (no text) |

## States

- **Default**: Base style for variant
- **Hover**: Color shift, shadow elevation
- **Active**: Darker shade, slight inset
- **Disabled**: 50% opacity, pointer-events: none
- **Loading**: Shows animated spinner, disabled state
- **Focus-visible**: 2px ring outline (keyboard only)

## React Usage

```tsx
import { Button } from "@/components/ui/button"

// Basic
<Button>Save Changes</Button>

// Variant and size
<Button variant="destructive" size="lg">Delete Account</Button>

// With loading state
<Button loading={isSubmitting}>Submitting...</Button>

// With icons
<Button leftIcon={<CheckIcon />}>Confirm</Button>

// As link (Radix pattern)
<Button asChild>
  <a href="/settings">Open Settings</a>
</Button>

// Form submit
<form onSubmit={handleSubmit}>
  <input type="email" placeholder="Email" />
  <Button type="submit">Subscribe</Button>
</form>
```

## Vue Usage

```vue
<template>
  <!-- Basic -->
  <Button>Save Changes</Button>

  <!-- Variant and size -->
  <Button variant="destructive" size="lg">Delete Account</Button>

  <!-- With loading state -->
  <Button :loading="isSubmitting">Submitting...</Button>

  <!-- With icons (slots) -->
  <Button>
    <template #left>
      <CheckIcon />
    </template>
    Confirm
  </Button>

  <!-- As link -->
  <Button as="a" href="/settings">Open Settings</Button>

  <!-- Form submit -->
  <form @submit="handleSubmit">
    <input type="email" placeholder="Email" />
    <Button type="submit">Subscribe</Button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/carmine/ui/Button.vue'
import { CheckIcon } from '@/components/icons'

const isSubmitting = ref(false)

async function handleSubmit() {
  isSubmitting.value = true
  try {
    // submit logic
  } finally {
    isSubmitting.value = false
  }
}
</script>
```

## Accessibility

- ✅ **Semantic HTML:** `<button>` element by default
- ✅ **Keyboard support:** Fully keyboard accessible (Tab, Enter, Space)
- ✅ **Focus management:** `:focus-visible` ring on keyboard focus (not mouse)
- ✅ **Disabled state:** `disabled` attribute prevents interaction and inherits disabled styling
- ✅ **Loading state:** `aria-busy="true"` announced to screen readers
- ✅ **Motion:** Animations respect `prefers-reduced-motion`
- ✅ **Contrast:** All variants meet WCAG AA color contrast (4.5:1 minimum)

**Keyboard behavior:**
- **Tab:** Focus the button
- **Enter / Space:** Activate button
- **Escape:** (No default behavior, form context dependent)

**Screen reader:**
- Button text is announced
- Loading state announced via `aria-busy="true"`
- Disabled state announced automatically

## When to Use

- ✅ Triggering actions (form submission, navigation, modal opening)
- ✅ Progressive disclosure (show more, expand details)
- ✅ Destructive actions (use `destructive` variant)
- ✅ Form submission (use `type="submit"`)
- ❌ Hyperlink navigation → use `<a>` tag instead (or Button `asChild`)
- ❌ Dropdown trigger → use `DropdownMenu` component
- ❌ Toggling on/off → use `Switch` or `Toggle` component

## Examples

### Primary Actions

```tsx
<Button variant="default" size="lg">Save Draft</Button>
<Button variant="default" size="lg">Continue</Button>
```

### Dangerous Actions

```tsx
<Button variant="destructive">Delete Forever</Button>
<Button variant="destructive" size="sm">Remove</Button>
```

### Loading State

```tsx
<Button loading>Creating...</Button>
<Button loading variant="terminal">Deploying...</Button>
```

### Icon Buttons

```tsx
<Button size="icon">
  <HeartIcon />
</Button>

<Button size="icon" variant="ghost">
  <MoreIcon />
</Button>
```

### Link Buttons (Radix asChild pattern)

```tsx
// React
<Button asChild>
  <a href="/docs">Read Documentation</a>
</Button>

// Vue
<Button as="a" href="/docs">Read Documentation</Button>
```

## Variants Comparison

```
default     → Primary brand action (violet background)
terminal    → Technical/code aesthetic (pixel font, dark border)
outline     → Secondary, bordered variant
ghost       → Minimal, text-only, high contrast text
accent      → Complementary action (cyan/green/amber)
destructive → Dangerous/destructive action (red background)
```

## Related Components

- **ButtonGroup:** Multiple related buttons
- **DropdownMenu:** Button with dropdown options
- **Link component:** For text-only navigation (not styled as button)
- **Form:** Context for button submission

## Changelog

- **v1.0.0:** Initial release with 6 variants, 4 sizes, loading state, icon support
