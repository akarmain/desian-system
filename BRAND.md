# Akarmain Brand Guidelines

## Mission

Provide a unified set of design solutions for interfaces: predictable components, clear typography, and semantic tokens. Enable teams to build pages quickly and consistently while maintaining a distinctive technical aesthetic.

## Brand Positioning

Design system for product interfaces, SaaS applications, and technical-forward portfolios. Focus on:

- **Clarity**: Information hierarchy and readability
- **Density**: Efficient use of space without clutter
- **Accessibility**: WCAG 2.1 AA compliance as baseline
- **Technical confidence**: Terminal-inspired aesthetic for engineering-focused brands

## Visual Language

### Dark-First Approach
- Primary theme is dark (`#07070c` background, `#eeeaff` text)
- Light mode is available as an alternative
- Violet primary color (#7C5CFF) maintains visibility in both themes

### Zero-Radius Policy
All components use `border-radius: 0px` by default. This sharp, geometric aesthetic:
- Conveys technical precision
- Reduces visual complexity
- Creates clear component boundaries
- Exception: pill shapes use `border-radius: 9999px`

### Color Palette

**Dark Theme (Primary):**
- Primary: Violet #7C5CFF (tech-forward, energetic)
- Cyan #00E5FF (accent, code-like)
- Green #00FF88 (success states)
- Amber #FFB800 (warnings)
- Danger #FF3B5C (errors)

**Light Theme (Alternative):**
- Primary: Purple #6642EE (softer violet)
- Cyan #0088BB (professional)
- Green #00AA55
- Amber #CC8800
- Danger #DD1144

### Typography System

Four font layers:

| Layer | Font | Use Case | Example |
|-------|------|----------|---------|
| **Display** | Space Grotesk | Page headings, branding | `<h1>`, banner titles |
| **Body** | Inter | All body text | Paragraphs, form labels |
| **Mono** | JetBrains Mono | Code, technical content | `<code>`, data display |
| **Pixel** | VT323 | Terminal UI only | Terminal output, retro components |

**Scale:**
```
h1 (30px), h2 (24px), h3 (20px), body (16px), sm (14px), xs (12px)
Font weights: regular (400), medium (500), semibold (600), bold (700)
```

### Motion

Three timing tiers for consistent rhythm:

```
--ds-motion-fast: 80ms     // UI feedback (button clicks, checkbox states)
--ds-motion-normal: 180ms  // Standard transitions (dropdowns, overlays)
--ds-motion-slow: 320ms    // Intro animations, page transitions
--ds-ease-carmine: cubic-bezier(.2, .8, .2, 1)  // Custom easing
```

All animations must respect `prefers-reduced-motion: reduce`.

### Spacing

Consistent 4px baseline:
```
4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px
```

Use tokens for ALL spacing. Never use arbitrary pixel values in components.

## Tone of Voice (UI Copy)

- **Direct**: Short, action-oriented language
- **Clear**: Explain what happened and what's next
- **Non-presumptuous**: Avoid exclamation marks, avoid blaming user for errors
- **Consistent**: Same terminology across the system

### Examples

**Buttons:** Action verbs
- ✅ "Save", "Submit", "Add", "Delete", "Download"
- ❌ "Click here", "Proceed", "OK"

**Error messages:** Describe + solution
- ✅ "Password too short. Use at least 8 characters."
- ❌ "Invalid password!"

**Confirmation dialogs:** Clear, specific language
- ✅ "This action cannot be undone. Delete 5 files?"
- ❌ "Are you sure?"

## Components & Patterns

### When to Add Components

A new component is justified when it:
1. Appears in 3+ places in the codebase
2. Has consistent styling across uses
3. Has distinct behavior/states that warrant encapsulation
4. Reduces code duplication meaningfully

### When NOT to Add Components

- Generic styled divs (use utility classes instead)
- Single-use layouts (use page-specific styles)
- Wrapper divs (use slots/composition instead)

## Design System vs. Brand

This design system (Akarmain) is distinct from individual brand implementations:
- The system provides primitives (Button, Card, Input)
- Brands customize through token overrides (colors, typography, spacing scales)
- Component structure remains stable across brands

Example: A fintech brand could swap primary color from violet to teal, but Button component structure stays the same.

## Versioning

Design system follows [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes (component API changes, significant visual changes)
- **MINOR**: New components, new variants, non-breaking additions
- **PATCH**: Bug fixes, documentation, accessibility improvements

See [CHANGELOG.md](./CHANGELOG.md) for version history.

