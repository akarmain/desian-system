# Prompt: Build Page

Build a complete page from design system components and patterns.

## Input Required

- Page type: landing, portfolio, dashboard, etc.
- Target audience and use case
- Key sections and content
- Device support (desktop, mobile, tablet)
- Performance constraints

## Instructions for AI

1. **Choose pattern:** Select from `patterns/*.md`
   - Landing Page, Portfolio, Pricing, Project Showcase, etc.

2. **Map components:** List all components with variants/sizes
   - Source: `components/*.md`
   - Note variant choices (e.g., Button `variant="primary"`, Card `variant="elevated"`)

3. **Use tokens:** Apply design system tokens
   - CSS: `var(--ds-primary)`, `var(--ds-space-4)`
   - Tailwind: Use configured classes from `tokens/tailwind.tokens.ts`
   - Never hardcode colors, spacing, shadows, or timing

4. **Ensure accessibility:**
   - All buttons/links keyboard accessible
   - Focus indicators visible (`:focus-visible`)
   - ARIA labels where needed (`aria-label`, `aria-describedby`, `aria-expanded`)
   - Semantic HTML (`<nav>`, `<main>`, `<section>`, `<button>`, `<a>`)
   - Color contrast ≥ 4.5:1 for body text

5. **Responsive design:**
   - Mobile-first approach
   - Grid breakpoints: mobile (320px), tablet (640px), desktop (768px+)
   - Touch targets minimum 44x44px

6. **Provide code template:**
   - React: `.tsx` with component imports
   - Vue: `.vue` with template + script setup

## References

- Token values: `tokens/colors.json`, `tokens/typography.json`, `tokens/spacing.json`
- Component API: `components/button.md`, `components/card.md`, etc.
- Patterns: `patterns/landing-page.md`, `patterns/portfolio-page.md`, etc.
- Examples: `examples/*.tsx`, `examples/*.html`

## Do NOT

- Hardcode colors/spacing (use tokens)
- Forget focus states or keyboard navigation
- Use non-semantic HTML
- Assume mobile/desktop only support

