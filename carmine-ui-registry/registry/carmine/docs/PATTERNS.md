# Carmine — Patterns

Recipes for assembling pages from Carmine blocks.

## Page chrome

```tsx
<div className="
  relative z-[2] mx-auto pb-20
  w-[min(1480px,calc(100%-120px))]
  border-l border-r border-[var(--border)]
  px-10
">
  <header className="sticky top-0 z-[var(--z-topbar)] …">…</header>
  <main>…</main>
</div>
```

Two outer rails (`border-l` + `border-r`) draw the page box. The sticky
topbar uses `color-mix(in srgb, var(--background) 88%, transparent)` plus
`backdrop-blur-xl` so it reads as a system bar, not a chrome.

## Section pattern

```tsx
<section id="work" className="py-16 border-t border-[var(--border)]">
  <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-end mb-10">
    <div>
      <Kicker>Work</Kicker>
      <h2>Selected systems.</h2>
    </div>
    <p className="text-[14px] leading-[1.6] max-w-md">…</p>
  </div>
  <div className="grid gap-3 lg:grid-cols-3">…</div>
</section>
```

Each section: 64px vertical padding, single 1px top border, kicker +
heading on the left, paragraph or action on the right.

## Kicker

```tsx
<div className="inline-flex items-center gap-2 mb-3 font-mono font-bold uppercase tracking-[0.07em] text-[11px] text-[var(--primary)]">
  <span aria-hidden className="block w-[18px] h-[2px] bg-[var(--primary)]" />
  Foundation
</div>
```

Always paired with an `<h2>`. The kicker is the system's "you are here"
marker — never use it without a heading directly below.

## Hero

Use `<HeroTerminal>`. Its left column is your value prop, the right is a
working terminal. Don't write your own hero markup — it'll drift from
the system within a sprint.

## Project card grids

```tsx
<div className="grid gap-3 lg:grid-cols-3">
  <ProjectCard … />
  <ProjectCard … />
  <ProjectCard … />
</div>
```

12px gap is the canonical spacing between Carmine cards.

## Terminal panels

Use `<CommandPanel>` to render any "log" surface — deploy logs, build
output, contact session, AI transcript. Pass `lines` for static
content; pass `children` to mount a live stream component inside.

## Skills / stack grid

`<SkillsGrid>` wraps cells in a single bordered frame and draws internal
borders only between cells. This is the canonical "everything fits in
one box" pattern. Use it for tech stack, principles, deliverables.

## Contact form

Use `<ContactConsole>`. It pairs a session-style transcript with a sharp
form. The submit button is the page's primary CTA.

## Landing page

For new landing pages, start from `<FullLandingPage>` and customize via
its props rather than re-implementing the layout.

## Anti-patterns

| Don't                                                                    | Do                                                                  |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Stack five primary buttons in a row                                       | One primary, others `outline` or `ghost`                            |
| Use cards on cards on cards                                              | One card layer per visual region — use lines for further hierarchy  |
| Add a 2nd theme on top of dark/light                                      | Stick to dark-first. If you need accent variation, swap `--primary` |
| Author your own glow (`shadow-[0_0_30px_#7c5cff]`)                        | Use `--shadow-glow` / `--shadow-glow-sm`                            |
| Add `rounded-md` for "softness"                                           | Trust the zero-radius policy                                        |
| Use `<button class="bg-purple-600 text-white px-4 py-2 rounded">`         | Use `<Button>`                                                      |
| Animate everything on scroll                                              | Animate the hero h1 and primary CTA only                            |
