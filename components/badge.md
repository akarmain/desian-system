# Badge Component

Small label or tag for categorization, status, or metadata. Non-interactive, purely informational.

## Purpose

- **Status indicators:** Active, inactive, draft, published
- **Tags/labels:** Categories, topics, skills
- **Metadata:** Version, release status, environment
- **Counters:** Unread count, notifications
- **Semantic markup:** Success, warning, danger states

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'accent' \| 'muted' \| 'terminal' \| 'primary' \| 'success' \| 'warning' \| 'destructive'` | `'default'` | Visual style |
| `children` | `ReactNode \| Vue slot` | — | Badge content (text) |

## Variants

| Variant | Color | Use Case |
|---------|-------|----------|
| `default` | Gray/neutral | Generic tags, labels |
| `primary` | Violet | Primary status, featured |
| `accent` | Cyan | Complementary, secondary |
| `muted` | Subtle gray | Disabled, inactive |
| `terminal` | Pixel font, dark | Technical, code-related |
| `success` | Green | Success, positive status |
| `warning` | Amber | Warning, caution |
| `destructive` | Red | Danger, error |

## React Usage

```tsx
import { Badge } from "@/components/ui/badge"

// Basic
<Badge>New Feature</Badge>

// Semantic status
<Badge variant="success">Published</Badge>
<Badge variant="warning">In Review</Badge>
<Badge variant="destructive">Deprecated</Badge>

// In lists
<div className="flex gap-2 flex-wrap">
  <Badge>React</Badge>
  <Badge>TypeScript</Badge>
  <Badge variant="primary">Featured</Badge>
</div>

// Status badges
{status === 'active' && <Badge variant="success">Active</Badge>}
{status === 'pending' && <Badge variant="warning">Pending</Badge>}
{status === 'archived' && <Badge variant="muted">Archived</Badge>}

// With metadata
<Badge variant="terminal">v2.1.0</Badge>
```

## Vue Usage

```vue
<template>
  <!-- Basic -->
  <Badge>New Feature</Badge>

  <!-- Semantic status -->
  <Badge variant="success">Published</Badge>
  <Badge variant="warning">In Review</Badge>
  <Badge variant="destructive">Deprecated</Badge>

  <!-- In lists -->
  <div class="flex gap-2 flex-wrap">
    <Badge>React</Badge>
    <Badge>TypeScript</Badge>
    <Badge variant="primary">Featured</Badge>
  </div>

  <!-- Status badges -->
  <Badge v-if="status === 'active'" variant="success">Active</Badge>
  <Badge v-else-if="status === 'pending'" variant="warning">Pending</Badge>
  <Badge v-else variant="muted">Archived</Badge>

  <!-- With metadata -->
  <Badge variant="terminal">v2.1.0</Badge>
</template>

<script setup lang="ts">
import { Badge } from '@/components/carmine/ui/Badge.vue'
import { computed } from 'vue'

const status = computed(() => /* ... */)
</script>
```

## States

- **Default:** Base state
- **Hover:** (No interactive state — badges are not clickable)

## Accessibility

- ✅ **Semantic:** Use `<span>` with appropriate role if needed
- ✅ **Color + text:** Don't rely on color alone for meaning
- ✅ **Contrast:** Colors meet WCAG AA standards
- ✅ **Screen reader:** Content is readable

**Avoid:**
```tsx
// ❌ Bad: Relies on color alone
<Badge variant="success">✓</Badge>  // What does this mean?

// ✅ Good: Color + text
<Badge variant="success">Approved</Badge>
```

## When to Use

- ✅ Status indicators (published, draft, active)
- ✅ Tags and categories
- ✅ Metadata (versions, environments)
- ✅ Semantic markers (success, warning, error)
- ❌ Buttons → use Button component
- ❌ Interactive actions → use Button or Link
- ❌ Count badges → use dedicated Chip/Counter component

## Examples

### Status Display

```tsx
<div className="flex items-center gap-3">
  <span>Project Name</span>
  {project.status === 'active' && <Badge variant="success">Live</Badge>}
  {project.status === 'draft' && <Badge variant="muted">Draft</Badge>}
</div>
```

### Tag List

```tsx
<div className="space-y-3">
  <h3>Skills</h3>
  <div className="flex flex-wrap gap-2">
    {skills.map(skill => (
      <Badge key={skill}>{skill}</Badge>
    ))}
  </div>
</div>
```

### Version Badge

```tsx
<Badge variant="terminal">v2.1.0</Badge>
<Badge>Stable</Badge>
```

### Mixed Semantic Badges

```tsx
<div className="space-y-2">
  <Badge variant="success">100% Test Coverage</Badge>
  <Badge variant="warning">Beta Release</Badge>
  <Badge variant="destructive">Breaking Change</Badge>
</div>
```

## Variants Comparison

```
default     → Neutral, generic use
primary     → Primary/featured
accent      → Secondary, complementary
muted       → Disabled, subtle
terminal    → Technical, code-like
success     → Positive, good status
warning     → Caution, attention needed
destructive → Negative, dangerous
```

## Related Components

- **Button:** Interactive actions (use Badge for read-only status)
- **Card:** Container for badge collections
- **Badge Group:** Multiple related badges (future component)

## Changelog

- **v1.0.0:** Initial release with 8 variants, comprehensive status coverage
