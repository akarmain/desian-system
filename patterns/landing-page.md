# Landing Page Pattern

High-converting single-page layout for product launches, SaaS intro, or portfolio.

## Purpose

- Product introduction and value proposition
- Lead generation (email capture)
- Feature showcase
- Social proof and credibility
- Clear call-to-action path

## Typical Structure

```
1. Navbar (with logo + CTA button)
2. Hero (headline, subheading, visual, CTA)
3. Social Proof (logos, customer count, testimonials)
4. Features Grid (3-4 key features with icons)
5. Testimonials (customer quotes, social proof)
6. Pricing Table (if SaaS)
7. Final CTA Section (action-oriented)
8. Footer (links, newsletter signup)
```

## Components Used

- **Navbar:** Logo, primary CTA
- **Button:** All CTAs (primary, secondary)
- **Card:** Feature cards, testimonial cards
- **Input:** Email signup, form fields
- **Modal:** Demo booking, video preview
- **Badge:** Feature tags, highlights

## React Example

```tsx
export default function LandingPage() {
  return (
    <>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b">
        <h1 className="text-2xl font-bold">Akarmain</h1>
        <Button>Get Started</Button>
      </nav>

      {/* Hero */}
      <section className="py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">Design Systems Made Simple</h2>
        <p className="text-xl text-text-soft mb-8">Build faster with unified components</p>
        <Button size="lg">Start Free Trial</Button>
      </section>

      {/* Features */}
      <section className="grid grid-cols-3 gap-6 py-16">
        {features.map(feature => (
          <Card key={feature.id} variant="elevated">
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>{feature.description}</CardContent>
          </Card>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-16 text-center">
        <h3 className="text-3xl font-bold mb-4">Ready to build faster?</h3>
        <Button size="lg" variant="default">Start Now</Button>
      </section>
    </>
  )
}
```

## Vue Example

```vue
<template>
  <main>
    <!-- Hero -->
    <section class="py-20 text-center">
      <h2 class="text-5xl font-bold mb-4">Design Systems Made Simple</h2>
      <p class="text-xl text-text-soft mb-8">Build faster with unified components</p>
      <Button size="lg">Start Free Trial</Button>
    </section>

    <!-- Features -->
    <section class="grid grid-cols-3 gap-6 py-16">
      <Card v-for="feature in features" :key="feature.id" variant="elevated">
        <CardHeader>
          <CardTitle>{{ feature.title }}</CardTitle>
        </CardHeader>
        <CardContent>{{ feature.description }}</CardContent>
      </Card>
    </section>

    <!-- CTA -->
    <section class="bg-primary text-primary-foreground py-16 text-center">
      <h3 class="text-3xl font-bold mb-4">Ready to build faster?</h3>
      <Button size="lg" variant="default">Start Now</Button>
    </section>
  </main>
</template>

<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import { Button } from '@/components/ui'
</script>
```

## Best Practices

- **Clear CTA path:** One primary CTA per section
- **Visual hierarchy:** Headlines > Subheadings > Body
- **Whitespace:** Generous padding between sections
- **Social proof:** Early testimonials/logos
- **Mobile first:** Responsive layout, readable on all screens
- **Performance:** Optimized images, lazy loading
- **Conversion focus:** Remove distractions, clear next steps

