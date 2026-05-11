# Prompt: Review UI

Audit UI/component for design system compliance, accessibility, and quality.

## Review Checklist

### Token Compliance
- [ ] No hardcoded colors (all `var(--ds-*)`)?
- [ ] No arbitrary spacing (all use `--ds-space-*`)?
- [ ] Border-radius is 0px or 9999px only?
- [ ] Shadows use predefined tokens?
- [ ] Animations use motion tokens?
- [ ] Z-index follows scale?
- [ ] Font stack uses design tokens?

### Visual Hierarchy
- [ ] Headings clearly distinct from body text
- [ ] Font sizes follow scale (12/14/16/18/20/24/30px)
- [ ] Font weights appropriate (400/500/600/700)
- [ ] Line heights readable (1.2/1.5/1.7)
- [ ] Color contrast ≥ 4.5:1 for normal, ≥ 3:1 for large
- [ ] No visual clutter, adequate whitespace
- [ ] Text color has meaning (not color-only indicator)

### Component States
- [ ] Hover state clear and obvious
- [ ] Active state distinct from hover
- [ ] Disabled state visually different
- [ ] Loading state shows feedback (spinner, opacity)
- [ ] Focus-visible styling present (keyboard only)
- [ ] Selected/checked states clear
- [ ] Error states use `destructive` color

### Responsive Design
- [ ] Mobile view: readable, no overflow
- [ ] Tablet view: appropriate layout shift
- [ ] Desktop view: full experience
- [ ] Touch targets ≥ 44x44px
- [ ] Images/videos responsive
- [ ] Grid breakpoints consistent (320/640/768px)

### Accessibility (WCAG 2.1 AA)
- [ ] Semantic HTML (`<button>`, `<a>`, `<input>`, `<nav>`, `<main>`, `<section>`)
- [ ] ARIA labels where needed (`aria-label`, `aria-describedby`, `aria-expanded`)
- [ ] Roles correct (`role="dialog"`, `role="tab"`, etc.)
- [ ] Keyboard navigation: Tab, Arrow, Enter, Escape
- [ ] Focus order logical (no `tabindex` > 0)
- [ ] Screen reader compatible
- [ ] Color contrast sufficient
- [ ] No layout shift on focus

### Interactive Elements
- [ ] Links have `href` (not `<div onclick>`)
- [ ] Buttons are `<button>` or `<a role="button">`
- [ ] Form inputs have `<label>`
- [ ] All clickable elements keyboard accessible
- [ ] Visible focus indicator on keyboard navigation

### Performance
- [ ] Animations smooth (60fps)
- [ ] No layout thrashing
- [ ] CSS is minimal and optimized
- [ ] No unused classes/styles

### Theme Support
- [ ] Dark mode works
- [ ] Light mode works (if applicable)
- [ ] Contrast maintained in both
- [ ] No hardcoded theme colors

### Code Quality
- [ ] Uses existing components (no reinventing)
- [ ] Follows naming conventions
- [ ] TypeScript types present
- [ ] No console errors/warnings
- [ ] Comments only where why isn't obvious

## Common Issues Found

| Issue | Fix |
|-------|-----|
| Hardcoded colors | Replace with `var(--ds-primary)`, etc. |
| Arbitrary padding | Use `--ds-space-*` scale |
| Blurry text | Ensure proper font rendering, avoid fractional pixels |
| Unreadable focus ring | Add `:focus-visible { outline: 2px solid var(--ds-ring) }` |
| Bad contrast | Increase font weight or change color |
| Non-responsive | Add `@media (max-width: 640px)` breakpoints |
| Missing ARIA | Add `aria-label`, `aria-describedby`, roles |
| Keyboard unreachable | Check `tabindex`, fix focus management |

## Questions to Ask

1. **Would a colorblind person understand this?** (not color-only coding)
2. **Can I use this keyboard-only?** (no mouse required)
3. **Is this readable on mobile?** (font size, touch targets)
4. **Does this work in light and dark mode?** (contrast in both)
5. **Is there visual feedback for all interactions?** (hover, focus, active)

## Report Template

```
UI Review for [Component/Page Name]

✅ Compliant Areas
- Token usage: Consistent across component
- Accessibility: Full keyboard support, ARIA labels present
- Responsive: Works on mobile, tablet, desktop

⚠️ Needs Attention
- [Color contrast below AA in dark mode for secondary text]
- [Focus ring barely visible on light backgrounds]

❌ Must Fix
- [Hardcoded colors: #7c5cff instead of var(--ds-primary)]
- [Non-semantic HTML: <div onclick> instead of <button>]

Recommendation: [Fix color contrast and use semantic button element]
```

## References

- Design system docs: `components/*.md`, `DESIGN.md`, `TOKENS.md`
- Component examples: `carmine-ui-registry/`, `vue-registry/`
- WCAG standards: https://www.w3.org/WAI/WCAG21/quickref/
- ARIA practices: https://www.w3.org/WAI/ARIA/apg/

## Do NOT

- Approve hardcoded values without refactoring
- Accept < AA color contrast
- Let poor keyboard navigation slide
- Skip ARIA attributes
- Ignore mobile readability

