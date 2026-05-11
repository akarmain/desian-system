# Carmine — Rules for Coding Agents

You are working inside a project that uses the **Carmine** UI system. Read
this file before generating any UI. The rules here are not suggestions.

## North star

> Sharp. Fast. Technical. Dark-first. Zero-radius.

Every interface decision must reinforce that mood. If a change makes the UI
look softer, friendlier, more "SaaS dashboard"-like, you are off-system.

---

## REQUIRED

1. **Use Carmine UI components first.** If `Button`, `Card`, `Input`,
   `Badge`, `Tabs`, `Dialog`, `DropdownMenu`, `Tooltip` exists, use it.
   Never roll your own equivalent.
2. **Use existing variants first.** Reach for `variant="terminal"` or
   `variant="outline"` before composing custom Tailwind on top of `default`.
3. **Use semantic tokens.** Color, spacing, radius, motion — all of it
   comes from CSS variables defined in `tokens.css`. Examples:
   `bg-[var(--background)]`, `text-[var(--foreground)]`, `border-[var(--border)]`,
   `text-[var(--muted-foreground)]`, `ring-[var(--ring)]`.
4. **Use blocks before authoring custom page sections.** If you need a
   hero, use `HeroTerminal`. If you need a contact form, use
   `ContactConsole`. Compose pages from blocks, not from raw divs.
5. **Mono uppercase for system text.** Buttons, badges, nav links,
   table heads, kickers — all use `font-mono`, `uppercase`, tight tracking.
   Body copy stays in `font-body` (Inter).
6. **One primary action per screen.** That action uses
   `<Button variant="default">`. Everything else is `outline` or `ghost`.
7. **Respect motion policy.** Base transitions are 180ms with the
   `cubic-bezier(.2,.8,.2,1)` ease. Motion is functional, never floaty.
   All animations must respect `prefers-reduced-motion`.
8. **Keep TypeScript clean.** Components ship with strict types. Don't
   widen prop types or use `any` to silence errors.

## FORBIDDEN

1. **Never create raw `<button>` elements when `Button` exists.** Same for
   inputs, badges, cards.
2. **Never hardcode HEX colors in JSX.** No `#7c5cff`, no `text-purple-500`,
   no `rgb(...)` in className. If you need a color, it lives in
   `tokens.css`.
3. **Never use arbitrary Tailwind colors** (`bg-purple-500`, `text-gray-400`,
   `border-zinc-700`). Use semantic tokens via arbitrary values
   (`bg-[var(--card)]`) or the mapped Tailwind utility names if your
   project's tailwind.config is wired to the tokens.
4. **Never invent new shadows.** Use `--shadow-glow`, `--shadow-glow-sm`,
   `--shadow-modal`, `--shadow-overlay`, `--shadow-toast` only.
5. **Never use rounded corners.** The system enforces
   `border-radius: 0 !important` globally. Don't try to defeat it with
   `!rounded-md` or inline `style={{ borderRadius }}`.
6. **Never invent new variants** unless explicitly asked. The variant set
   is curated; adding a fifth button variant dilutes the system.
7. **Never import third-party visual libraries** (Material UI, Chakra,
   Mantine, Ant Design, daisyUI). Radix primitives are allowed because
   they are headless.
8. **Never use generic SaaS/Bootstrap visuals.** No gradient buttons. No
   pill-shaped tags. No drop-shadowed white cards on grey backgrounds.
9. **Never bypass the dark-first contract.** The site must look correct
   with no theme attribute set (defaults to dark). Light theme is opt-in
   via `data-theme="light"` or the `.light` class.

---

## Where things live

After running `shadcn add` against the Carmine registry, files land at:

| Source in registry                           | Installed path                       |
| -------------------------------------------- | ------------------------------------ |
| `registry/carmine/styles/tokens.css`         | `app/styles/carmine/tokens.css`      |
| `registry/carmine/styles/animations.css`     | `app/styles/carmine/animations.css`  |
| `registry/carmine/styles/globals.css`        | `app/styles/carmine/globals.css`     |
| `registry/carmine/lib/utils.ts`              | `lib/utils.ts`                       |
| `registry/carmine/components/ui/*.tsx`       | `components/ui/*.tsx`                |
| `registry/carmine/blocks/*.tsx`              | `components/blocks/*.tsx`            |

In your app's root CSS (e.g. `app/globals.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import './styles/carmine/globals.css';
```

That single import pulls in tokens, animations, the grid background, the
grain layer, and the CRT scan-lines.

---

## Quick decision flow

1. Is there a Carmine component for this? → Use it.
2. Is there a Carmine block for this section? → Use it.
3. Need to compose? → Compose from existing components/blocks.
4. Stuck? → Read `DESIGN.md`, `TOKENS.md`, `COMPONENTS.md`, `PATTERNS.md`.
5. Still stuck? → Stop. Ask the user before inventing new visual rules.

---

## Self-check before you ship

Run through this list before claiming work is done:

- [ ] No raw HEX colors in JSX/CSS
- [ ] No `bg-{color}-{n}` Tailwind palette classes
- [ ] No rounded corners
- [ ] No new shadows
- [ ] No new keyframes (use the ones in `animations.css`)
- [ ] Every interactive element has a visible focus state
- [ ] Every animation respects reduced motion
- [ ] Light theme renders without broken contrast
- [ ] TypeScript compiles (`tsc --noEmit`)
