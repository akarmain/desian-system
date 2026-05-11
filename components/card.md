# Card Component

Container for grouped related content. Includes flexible subcomponents for header, footer, title, description, and content.

## Purpose

- **Content grouping:** Visually organize related information
- **Elevated surfaces:** Cards, panels, modules
- **Interactive containers:** Project cards, user profiles
- **Visual separation:** Distinct content areas on a page

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'glass' \| 'terminal' \| 'elevated'` | `'default'` | Visual style |
| `className` (React) / `class` (Vue) | `string` | — | Additional CSS classes |

## Variants

| Variant | Style | Use Case |
|---------|-------|----------|
| `default` | Flat surface with subtle grid texture | Standard content containers |
| `glass` | Frosted glass effect with backdrop blur | Over-image, hero sections |
| `terminal` | Dark with CRT scan-lines overlay | Technical, code-like content |
| `elevated` | Soft shadow, glow effect | Hero cards, featured content |

## Subcomponents

### CardHeader
Container for card title and description.

```tsx
// React
<Card>
  <CardHeader>
    <CardTitle>Project Details</CardTitle>
    <CardDescription>Edit your project settings</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>

// Vue
<Card>
  <CardHeader>
    <CardTitle>Project Details</CardTitle>
    <CardDescription>Edit your project settings</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>
```

### CardTitle
Heading for the card. Renders as `<h3>` by default.

| Prop | Type | Default |
|------|------|---------|
| `as` (Vue only) | `'h1' \| 'h2' \| 'h3' \| 'h4'` | `'h3'` | HTML heading level |

### CardDescription
Subtitle or description under CardTitle.

### CardContent
Main content area of the card.

### CardFooter
Footer section, typically for actions or metadata.

## React Usage

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Basic card
<Card>
  <CardHeader>
    <CardTitle>Settings</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Your settings go here</p>
  </CardContent>
</Card>

// Full structure
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Payment Method</CardTitle>
    <CardDescription>Add or update your payment information</CardDescription>
  </CardHeader>
  <CardContent>
    {/* form or content */}
  </CardContent>
  <CardFooter>
    <Button variant="ghost">Cancel</Button>
    <Button>Save</Button>
  </CardFooter>
</Card>

// Glass variant
<Card variant="glass">
  <CardContent className="py-12">
    <h2>Special Offer</h2>
    <p>Limited time only</p>
  </CardContent>
</Card>

// Terminal variant
<Card variant="terminal">
  <CardHeader>
    <CardTitle>System Status</CardTitle>
  </CardHeader>
  <CardContent>
    <code>Status: Running</code>
  </CardContent>
</Card>
```

## Vue Usage

```vue
<template>
  <!-- Basic card -->
  <Card>
    <CardHeader>
      <CardTitle>Settings</CardTitle>
    </CardHeader>
    <CardContent>
      <p>Your settings go here</p>
    </CardContent>
  </Card>

  <!-- Full structure -->
  <Card variant="elevated">
    <CardHeader>
      <CardTitle>Payment Method</CardTitle>
      <CardDescription>Add or update your payment information</CardDescription>
    </CardHeader>
    <CardContent>
      <!-- form or content -->
    </CardContent>
    <CardFooter>
      <Button variant="ghost">Cancel</Button>
      <Button>Save</Button>
    </CardFooter>
  </Card>

  <!-- Glass variant -->
  <Card variant="glass">
    <CardContent class="py-12">
      <h2>Special Offer</h2>
      <p>Limited time only</p>
    </CardContent>
  </Card>

  <!-- Terminal variant with custom heading level -->
  <Card variant="terminal">
    <CardHeader>
      <CardTitle as="h2">System Status</CardTitle>
    </CardHeader>
    <CardContent>
      <code>Status: Running</code>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/carmine/ui/Card.vue'
import { Button } from '@/components/carmine/ui/Button.vue'
</script>
```

## Accessibility

- ✅ **Semantic structure:** Use `CardHeader` → `CardTitle` → `CardDescription` for proper document outline
- ✅ **Heading levels:** `CardTitle` defaults to `<h3>`, changeable via `as` prop (Vue) for proper hierarchy
- ✅ **Focus:** If card is interactive (clickable), wrap content in `<button>` or `<a>`
- ✅ **Skip links:** For long card content, provide ways to skip past intro
- ✅ **Contrast:** Text meets WCAG AA standards (4.5:1 for body, 3:1 for large)

## When to Use

- ✅ Group related information
- ✅ Create visual sections on a page
- ✅ Display content previews (projects, articles, profiles)
- ✅ Contained forms or widgets
- ❌ Simple text blocks → use plain elements
- ❌ Navigation → use nav elements, not cards

## Examples

### Project Card

```tsx
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Design System v2</CardTitle>
    <CardDescription>React + Vue components library</CardDescription>
  </CardHeader>
  <CardContent>
    <p>A comprehensive design system...</p>
  </CardContent>
  <CardFooter className="flex gap-2">
    <Badge>Active</Badge>
    <Button size="sm" asChild>
      <a href="/project/123">View</a>
    </Button>
  </CardFooter>
</Card>
```

### Settings Card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Account Settings</CardTitle>
  </CardHeader>
  <CardContent>
    <form>
      <Input placeholder="Email" />
      <Input placeholder="Username" />
    </form>
  </CardContent>
  <CardFooter>
    <Button type="submit">Save Changes</Button>
  </CardFooter>
</Card>
```

### Glass Overlay Card

```tsx
<Card variant="glass">
  <CardContent className="text-center py-16">
    <h2>Limited Offer</h2>
    <p>50% off for the first month</p>
    <Button size="lg">Get Started</Button>
  </CardContent>
</Card>
```

## Variants Comparison

```
default   → Standard, flat, textured
elevated  → With shadow, glow effect
glass     → Frosted, backdrop blur
terminal  → Dark, CRT effect
```

## Related Components

- **Button:** Actions within card footer
- **Badge:** Tags, status indicators
- **Input/Form:** Content area for forms
- **Dialog:** Card modal variation

## Changelog

- **v1.0.0:** Initial release with 4 variants and subcomponents (Header, Title, Description, Content, Footer)
