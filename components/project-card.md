# Project Card Component

Display project/portfolio card with title, description, tags, and action link.

## Purpose

- **Portfolio showcase:** Display completed projects
- **Project directory:** Catalog of available work
- **Case studies:** Featured project highlights
- **Portfolio galleries:** Grid of related projects

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | (required) | Project name/title |
| `description` | `string` | — | Short project description |
| `tags` | `string[]` | — | Technology/skill tags |
| `status` | `{ label, tone? }` | — | Status badge |
| `metrics` | `{ label, value }[]` | — | Key metrics (max 3) |
| `kind` | `string` | — | Project category (SaaS, Landing, etc.) |
| `cta` | `{ label, href?, onAction? }` | — | Action button |

## React Usage

```tsx
import { ProjectCard } from "@/components/blocks/project-card"

<ProjectCard
  title="Design System v2"
  description="React + Vue component library with unified tokens"
  kind="SaaS"
  tags={["React", "TypeScript", "Tailwind"]}
  status={{ label: "Active", tone: "success" }}
  metrics={[
    { label: "Components", value: "15+" },
    { label: "Released", value: "Q2 2024" },
    { label: "Users", value: "500+" }
  ]}
  cta={{
    label: "View Project",
    href: "/projects/design-system"
  }}
/>
```

## Vue Usage

```vue
<template>
  <ProjectCard
    title="Design System v2"
    description="React + Vue component library with unified tokens"
    kind="SaaS"
    :tags="['React', 'TypeScript', 'Tailwind']"
    :status="{ label: 'Active', tone: 'success' }"
    :metrics="[
      { label: 'Components', value: '15+' },
      { label: 'Released', value: 'Q2 2024' },
      { label: 'Users', value: '500+' }
    ]"
    :cta="{ label: 'View Project', href: '/projects/design-system' }"
  />
</template>

<script setup lang="ts">
import { ProjectCard } from '@/components/carmine/blocks/ProjectCard.vue'
</script>
```

## Structure

```
ProjectCard
├── Header
│   ├── Title
│   └── Status Badge
├── Description
├── Metrics (optional, 3 max)
├── Tags
└── Footer (CTA)
```

## Examples

### Minimal

```tsx
<ProjectCard
  title="Mobile App"
  description="iOS/Android native app for task management"
  cta={{ label: "View", href: "/project/mobile-app" }}
/>
```

### Full Featured

```tsx
<ProjectCard
  title="E-commerce Platform"
  description="Full-stack SaaS for online stores. 10K+ active merchants"
  kind="SaaS"
  tags={["Next.js", "Node.js", "PostgreSQL", "Stripe"]}
  status={{ label: "Shipped", tone: "success" }}
  metrics={[
    { label: "GMV", value: "$5M+" },
    { label: "Users", value: "10K" },
    { label: "Uptime", value: "99.99%" }
  ]}
  cta={{ label: "Case Study", href: "/case/ecommerce" }}
/>
```

## Accessibility

- ✅ **Semantic:** Use `<article>` or `<div role="article">`
- ✅ **Heading:** Project title uses appropriate heading level
- ✅ **Links:** CTA is a proper `<a>` tag with href
- ✅ **Focus:** All interactive elements keyboard accessible

## When to Use

- ✅ Portfolio pages
- ✅ Project galleries
- ✅ Case study showcases
- ✅ Directory listings
- ❌ Blog post preview → use BlogCard component
- ❌ Product listing → use ProductCard component

## Variants

**Compact:** Minimal information, thumbnail only
**Featured:** Full information, prominent placement

## Related Components

- **Card:** Base container
- **Badge:** Status indicators, tags
- **Button:** Action links
- **Grid:** Layout for multiple cards

## Changelog

- **v1.0.0:** Initial release with flexible data structure and status badges
