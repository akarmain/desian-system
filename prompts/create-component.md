# Prompt: Create Component

Create a new component that aligns with design system tokens, patterns, and accessibility standards.

## Steps

1. **Define purpose & use cases**
   - When and why this component exists
   - Problem it solves
   - Comparison with existing components

2. **Design API (props/slots)**
   - List all props with types and defaults
   - Document slot locations (React children, Vue slots)
   - Ensure consistency with existing components
   - Follow naming: `variant`, `size`, `disabled`, `loading`, `asChild` (React)

3. **Define variants, sizes, states**
   - Visual variants: e.g., `variant="primary" | "outline" | "ghost"`
   - Sizes: `size="sm" | "md" | "lg"`
   - States: default, hover, active, disabled, loading, focus-visible

4. **Bind styles to tokens (never hardcode)**
   - Colors: Use `var(--ds-primary)`, `var(--ds-text)`, etc.
   - Spacing: Use `var(--ds-space-4)`, `var(--ds-space-6)`, etc.
   - Shadows: Use `var(--ds-shadow-modal)`, etc.
   - Motion: Use `var(--ds-motion-normal)`, `var(--ds-ease-carmine)`, etc.
   - Radius: Always `var(--ds-radius)` (which is 0px)

5. **Accessibility (WCAG 2.1 AA minimum)**
   - Keyboard navigation: Tab, Arrow keys, Enter, Escape
   - Focus indicators: visible `:focus-visible` styling
   - ARIA: Labels, descriptions, roles, live regions
   - Semantic HTML: `<button>`, `<a>`, `<input>`, not `<div>` with click handlers
   - Color contrast: ≥ 4.5:1 for normal, ≥ 3:1 for large
   - Motion: Respect `prefers-reduced-motion`

6. **Implementation**
   - React: Use CVA (class-variance-authority) for variants
   - Vue: Computed class bindings with variant maps
   - Both: Export TypeScript interfaces for props

7. **Documentation in components/*.md**
   - Purpose & use cases
   - Props table with types
   - Variants with examples
   - React code example
   - Vue code example
   - Accessibility notes
   - When to use / when NOT to use
   - Related components

8. **Examples (if non-trivial)**
   - Add to `examples/` folder
   - Show React and/or Vue usage
   - Demonstrate common patterns

## Component Checklist

- [ ] Purpose and use cases documented
- [ ] Props API defined with TypeScript types
- [ ] Variants, sizes, states defined
- [ ] All styles use design tokens (no hardcoded values)
- [ ] Keyboard navigation fully functional
- [ ] Focus-visible styling implemented
- [ ] ARIA attributes added (role, aria-label, aria-expanded, etc.)
- [ ] Semantic HTML used
- [ ] prefers-reduced-motion respected
- [ ] Color contrast verified (4.5:1 or better)
- [ ] Component documented in `components/<name>.md`
- [ ] Example provided if complex
- [ ] Works in both dark and light themes

## References

- Existing components: `components/*.md`
- Design tokens: `tokens/*.json` and `tokens/index.css`
- React patterns: `carmine-ui-registry/registry/carmine/components/ui/*.tsx`
- Vue patterns: `vue-registry/components/ui/*.vue`
- ARIA standards: https://www.w3.org/WAI/ARIA/apg/

## Do NOT

- Use hex colors directly (always `var(--ds-*)`)
- Forget disabled/loading/focus states
- Skip ARIA attributes
- Use non-semantic HTML elements as buttons
- Assume one framework (create for both React & Vue)
- Skip accessibility in favor of aesthetics

