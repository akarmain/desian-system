# Prompt: Refactor to Design System

Refactor existing code/component to use design system tokens and standards.

## Steps

1. **Find hardcoded values**
   - Colors: `#7c5cff`, `rgb(...)`, `hsl(...)`
   - Spacing: `16px`, `1rem`, margin/padding hardcodes
   - Radius: `border-radius: 8px`
   - Shadows: `box-shadow: ...`
   - Motion: `transition: 300ms`
   - Z-index: numeric values
   - Font sizes, weights, families

2. **Replace with tokens**
   - Colors: `var(--ds-primary)`, `var(--ds-surface)`, `var(--ds-text)`
   - Spacing: `var(--ds-space-4)`, `var(--ds-space-6)`
   - Radius: `var(--ds-radius)` or `var(--ds-radius-full)` for pills
   - Shadows: `var(--ds-shadow-modal)`, `var(--ds-shadow-glow)`
   - Motion: `var(--ds-motion-normal)`, `var(--ds-ease-carmine)`
   - Z-index: `var(--ds-z-overlay)`, `var(--ds-z-toast)`

3. **Verify states**
   - Hover: Does it change color/shadow/scale?
   - Active: Is there visual feedback?
   - Disabled: Is it visually distinct?
   - Loading: Is there feedback (spinner, opacity)?
   - Focus-visible: Is keyboard focus obvious?

4. **Test accessibility**
   - Color contrast: Text ≥ 4.5:1 (or 3:1 for large)
   - Keyboard navigation: Tab through all interactive elements
   - Screen reader: Can screen reader announce all content?
   - ARIA: Are labels, descriptions, roles present where needed?

5. **Verify responsive design**
   - Mobile: Readable on small screens, touch targets ≥ 44x44px
   - Tablet: Proper breakpoint handling
   - Desktop: Full experience on large screens

6. **Theme support**
   - Does it work in both dark and light themes?
   - Are light-specific overrides needed?
   - Test: `data-theme="light"` / `data-theme="dark"`

7. **Performance**
   - Remove unused classes/styles
   - Optimize animations (use GPU-accelerated properties)
   - Check bundle size impact

## Refactoring Checklist

- [ ] All hardcoded colors replaced with `var(--ds-*)`
- [ ] All spacing values use tokens
- [ ] Radius values consistent (0px or 9999px)
- [ ] Shadows use predefined tokens
- [ ] Animations use motion tokens
- [ ] Z-index uses token scale
- [ ] All states (hover/active/disabled/focus/loading) implemented
- [ ] Color contrast verified
- [ ] Keyboard navigation works
- [ ] ARIA attributes added/verified
- [ ] Semantic HTML structure
- [ ] Works dark + light theme
- [ ] Mobile/tablet/desktop responsive
- [ ] prefers-reduced-motion respected

## Common Replacements

```
❌ color: #0e0c1e         →  ✅ color: var(--ds-text)
❌ padding: 16px 24px     →  ✅ padding: var(--ds-space-4) var(--ds-space-6)
❌ border-radius: 8px     →  ✅ border-radius: var(--ds-radius)
❌ box-shadow: 0 4px 12px →  ✅ box-shadow: var(--ds-shadow-overlay)
❌ transition: 300ms      →  ✅ transition: var(--ds-motion-normal)
```

## References

- Token values: `tokens/index.css`
- Component examples: `components/*.md`
- React examples: `carmine-ui-registry/registry/carmine/components/ui/*.tsx`
- Vue examples: `vue-registry/components/ui/*.vue`

## Do NOT

- Leave any hardcoded hex colors
- Use arbitrary Tailwind values if token exists
- Skip focus-visible styling
- Forget dark theme support
- Assume keyboard navigation works (test it)

