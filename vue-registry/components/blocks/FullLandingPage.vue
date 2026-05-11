<template>
  <div class="full-landing">
    <header class="full-landing__header">
      <a class="full-landing__brand" href="#top">
        <span class="full-landing__logo" aria-hidden="true" />
        <span class="full-landing__brand-copy">
          <span class="full-landing__brand-title">{{ brandTitle }}</span>
          <span class="full-landing__brand-sub">{{ brandSub }}</span>
        </span>
      </a>

      <nav class="full-landing__nav" aria-label="Sections">
        <a v-for="item in nav" :key="item.href" class="full-landing__nav-link" :href="item.href">
          {{ item.label }}
        </a>
      </nav>

      <Button size="sm" variant="ghost">Search</Button>
    </header>

    <main id="top">
      <HeroTerminal
        title="Sharp. Fast. Technical."
        lead="Dark-first, zero-radius UI kit for premium digital products. Glitch effects, pixel accents, CRT textures, terminal aesthetic."
      />

      <section id="work" class="full-landing__section">
        <div class="full-landing__section-header">
          <div>
            <div class="full-landing__kicker">
              <span class="full-landing__kicker-line" aria-hidden="true" />
              Work
            </div>
            <h2 class="full-landing__title">Selected systems.</h2>
          </div>
          <p class="full-landing__section-copy">
            Live products. Each one shipped end-to-end: design, build, deploy.
          </p>
        </div>

        <div class="full-landing__projects">
          <ProjectCard
            v-for="project in projects"
            :key="project.title"
            v-bind="project"
          />
        </div>
      </section>

      <section id="stack" class="full-landing__section">
        <div class="full-landing__section-header">
          <div>
            <div class="full-landing__kicker">
              <span class="full-landing__kicker-line" aria-hidden="true" />
              Stack
            </div>
            <h2 class="full-landing__title">Build pipeline.</h2>
          </div>
          <Badge variant="primary">Pipeline v3</Badge>
        </div>

        <div class="full-landing__panels">
          <CommandPanel
            label="carmine/deploy.log"
            :lines="[
              { prompt: '$', text: 'git push origin main' },
              { text: 'Resolving deltas 100%...', status: 'info', indent: true },
              { prompt: '$', text: 'vercel --prod' },
              { text: 'Build finished in 4.2s', status: 'ok', indent: true },
            ]"
          />
          <CommandPanel
            label="carmine/build.flow"
            :lines="[
              { prompt: '$', text: 'plan --brief=landing' },
              { text: 'Wireframe + tokens', status: 'ok', indent: true },
              { prompt: '$', text: 'build --ship' },
              { text: 'Ready for review', status: 'ok', indent: true },
            ]"
          />
        </div>
      </section>

      <SkillsGrid
        id="foundation"
        kicker="Foundation"
        title="What's inside."
        description="Tokens, components, blocks. All token-driven. All sharp."
        :columns="4"
        :items="skills"
      />

      <ContactConsole id="contact" @submit="$emit('contact-submit', $event)" />
    </main>

    <footer class="full-landing__footer">
      <span>Carmine - sharp UI system</span>
      <Badge variant="muted">v1.0</Badge>
    </footer>
  </div>
</template>

<script setup lang="ts">
import Button from '../ui/Button.vue'
import Badge from '../ui/Badge.vue'
import HeroTerminal from './HeroTerminal.vue'
import ProjectCard from './ProjectCard.vue'
import CommandPanel from './CommandPanel.vue'
import SkillsGrid from './SkillsGrid.vue'
import ContactConsole from './ContactConsole.vue'
import type { SkillEntry } from '../../lib/types'

interface NavItem {
  label: string
  href: string
}

interface Props {
  brandTitle?: string
  brandSub?: string
  nav?: NavItem[]
}

withDefaults(defineProps<Props>(), {
  brandTitle: 'Carmine',
  brandSub: 'v1 / sharp UI kit',
  nav: () => [
    { label: 'Foundation', href: '#foundation' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ],
})

defineEmits<{
  'contact-submit': [payload: { email: string; brief: string }]
}>()

const projects = [
  {
    kind: 'SaaS',
    title: 'Creator CRM',
    status: { label: 'Live', tone: 'success' as const },
    description: 'Pipeline for solo creators. Auth, billing, dashboards, automations.',
    metrics: [
      { value: '21d', label: 'shipped' },
      { value: '4', label: 'roles' },
      { value: '99.9', label: 'uptime' },
    ],
    tags: ['Next.js', 'Postgres', 'Stripe'],
    cta: { label: 'View case', href: '#' },
  },
  {
    kind: 'Landing',
    title: 'AI School',
    status: { label: 'Build', tone: 'primary' as const },
    description: 'Course platform with cohort scheduling and live deploy logs.',
    metrics: [
      { value: '7d', label: 'mvp' },
      { value: '12', label: 'screens' },
      { value: '95', label: 'lighthouse' },
    ],
    tags: ['Astro', 'Edge', 'tRPC'],
    cta: { label: 'View case', href: '#' },
  },
  {
    kind: 'Automation',
    title: 'Crypto Parser',
    status: { label: 'Review', tone: 'warning' as const },
    description: 'Realtime market scanner with anomaly alerts and webhook fan-out.',
    metrics: [
      { value: '14d', label: 'shipped' },
      { value: '8', label: 'feeds' },
      { value: '42ms', label: 'p95' },
    ],
    tags: ['Rust', 'NATS', 'Grafana'],
    cta: { label: 'View case', href: '#' },
  },
]

const skills: SkillEntry[] = [
  { name: 'Tokens', level: '14', meta: 'Brand + semantic layers', tone: 'primary' },
  { name: 'Type', level: '4', meta: 'Grotesk / Mono / Pixel', tone: 'primary' },
  { name: 'Components', level: '40+', meta: 'Radix/Reka-backed primitives', tone: 'primary' },
  { name: 'Themes', level: '2', meta: 'Dark-first / Light', tone: 'primary' },
  { name: 'Motion', level: '180ms', meta: 'Functional, never floaty', tone: 'accent' },
  { name: 'Glitch FX', level: 'hover', meta: 'Chromatic on intent', tone: 'accent' },
  { name: 'Grain', level: 'SVG', meta: 'Noise + scan lines', tone: 'accent' },
  { name: 'A11y', level: 'AA', meta: 'Focus rings + reduced-motion', tone: 'accent' },
]
</script>

<style scoped>
.full-landing {
  position: relative;
  z-index: 2;
  width: min(1480px, calc(100% - 120px));
  margin-inline: auto;
  padding-inline: 40px;
  padding-bottom: 80px;
  border-inline: 1px solid var(--border);
}
@media (max-width: 760px) {
  .full-landing {
    width: 100%;
    padding-inline: 18px;
    border-inline: 0;
  }
}
.full-landing__header {
  position: sticky;
  top: 0;
  z-index: var(--z-topbar, 50);
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  padding-block: 10px;
  border-bottom: 1px solid var(--border);
  background-color: color-mix(in srgb, var(--background) 88%, transparent);
  backdrop-filter: blur(18px);
}
@media (max-width: 860px) {
  .full-landing__header {
    grid-template-columns: 1fr auto;
  }
  .full-landing__nav { display: none; }
}
.full-landing__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: inherit;
  text-decoration: none;
}
.full-landing__logo {
  display: block;
  width: 34px;
  height: 34px;
  background-color: var(--primary);
  box-shadow: 0 0 8px var(--primary-glow);
}
.full-landing__brand-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.full-landing__brand-title {
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  font-size: 15px;
  font-weight: 700;
  line-height: 1;
  color: var(--foreground);
}
.full-landing__brand-sub {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .06em;
  line-height: 1;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.full-landing__nav {
  justify-self: center;
}
.full-landing__nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding-inline: 12px;
  border: 1px solid transparent;
  color: var(--muted-foreground);
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .05em;
  text-transform: uppercase;
  text-decoration: none;
  transition:
    border-color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)),
    background-color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)),
    color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}
.full-landing__nav-link:hover {
  border-color: var(--border-hi);
  background-color: var(--card);
  color: var(--foreground);
}
.full-landing__section {
  padding-block: 64px;
  border-top: 1px solid var(--border);
}
.full-landing__section-header {
  display: grid;
  align-items: end;
  gap: 24px;
  margin-bottom: 40px;
}
@media (min-width: 640px) {
  .full-landing__section-header { grid-template-columns: 1fr auto; }
}
.full-landing__kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--primary);
}
.full-landing__kicker-line {
  display: block;
  width: 18px;
  height: 2px;
  background-color: var(--primary);
}
.full-landing__title {
  margin: 0;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  color: var(--foreground);
}
.full-landing__section-copy {
  max-width: 440px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-soft, var(--muted-foreground));
}
.full-landing__projects,
.full-landing__panels {
  display: grid;
  gap: 12px;
}
@media (min-width: 1024px) {
  .full-landing__projects { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .full-landing__panels { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.full-landing__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 40px;
  margin-top: 40px;
  border-top: 1px solid var(--border);
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
@media (prefers-reduced-motion: reduce) {
  .full-landing__nav-link { transition: none; }
}
</style>
