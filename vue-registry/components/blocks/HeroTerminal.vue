<template>
  <section class="hero-terminal">
    <div class="hero-terminal__copy">
      <div class="hero-terminal__kicker">
        <span class="hero-terminal__kicker-line" aria-hidden="true" />
        {{ kicker }}
      </div>

      <h1 class="hero-terminal__title">
        <slot name="title">{{ title }}</slot>
      </h1>

      <p v-if="lead" class="hero-terminal__lead">{{ lead }}</p>

      <div class="hero-terminal__actions">
        <slot name="actions">
          <Button size="lg">Components</Button>
          <Button size="lg" variant="outline">View tokens</Button>
          <Button size="lg" variant="terminal">[ TERMINAL ]</Button>
        </slot>
      </div>
    </div>

    <aside class="hero-terminal__panel" aria-label="Terminal preview">
      <div class="hero-terminal__panel-bar">
        <div class="hero-terminal__dots" aria-hidden="true">
          <i class="hero-terminal__dot hero-terminal__dot--close" />
          <i class="hero-terminal__dot hero-terminal__dot--min" />
          <i class="hero-terminal__dot hero-terminal__dot--max" />
        </div>
        <span class="hero-terminal__label">{{ terminalLabel }}</span>
        <Badge variant="primary">{{ terminalChip }}</Badge>
      </div>

      <div class="hero-terminal__body">
        <div
          v-for="(line, index) in renderLines"
          :key="`${index}-${line.text}`"
          class="hero-terminal__line"
        >
          <span v-if="line.prompt" class="hero-terminal__prompt">{{ line.prompt }}</span>
          <span v-else-if="line.indent" class="hero-terminal__indent" aria-hidden="true" />
          <span :class="['hero-terminal__text', line.status && `hero-terminal__text--${line.status}`]">
            {{ line.text }}
          </span>
        </div>
        <div class="hero-terminal__line" aria-hidden="true">
          <span class="hero-terminal__prompt">$</span>
          <span class="hero-terminal__cursor" />
        </div>
      </div>

      <div class="hero-terminal__metrics">
        <div
          v-for="(metric, index) in renderMetrics"
          :key="metric.label"
          :class="['hero-terminal__metric', index < renderMetrics.length - 1 && 'hero-terminal__metric--border']"
        >
          <strong>{{ metric.value }}</strong>
          <span>{{ metric.label }}</span>
        </div>
      </div>
    </aside>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from '../ui/Button.vue'
import Badge from '../ui/Badge.vue'
import type { HeroTerminalLine, HeroTerminalMetric } from '../../lib/types'

interface Props {
  kicker?: string
  title?: string
  lead?: string
  terminalLabel?: string
  terminalChip?: string
  lines?: HeroTerminalLine[]
  metrics?: HeroTerminalMetric[]
}

const props = withDefaults(defineProps<Props>(), {
  kicker: 'Carmine UI System',
  title: 'Sharp. Fast. Technical.',
  lead: '',
  terminalLabel: 'carmine/system.run',
  terminalChip: 'v1.0',
  lines: undefined,
  metrics: undefined,
})

const defaultLines: HeroTerminalLine[] = [
  { prompt: '$', text: 'init carmine --mode=dark' },
  { text: 'Loading semantic tokens...', status: 'muted', indent: true },
  { text: 'Colors: semantic layer ready', status: 'ok', indent: true },
  { text: 'Type: Grotesk / Mono / Pixel', status: 'ok', indent: true },
  { text: 'Components: states compiled', status: 'ok', indent: true },
  { prompt: '$', text: 'apply --fx=glitch,noise,scanlines' },
  { text: 'Zero radius policy: enforced', status: 'ok', indent: true },
]

const defaultMetrics: HeroTerminalMetric[] = [
  { value: '0px', label: 'radius' },
  { value: '2', label: 'themes' },
  { value: '40+', label: 'states' },
]

const renderLines = computed(() => props.lines ?? defaultLines)
const renderMetrics = computed(() => props.metrics ?? defaultMetrics)
</script>

<style scoped>
.hero-terminal {
  display: grid;
  align-items: start;
  gap: 40px;
  padding-block: 80px;
}
@media (min-width: 1024px) {
  .hero-terminal { grid-template-columns: 1.1fr .9fr; }
}

.hero-terminal__kicker {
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
.hero-terminal__kicker-line {
  display: block;
  width: 18px;
  height: 2px;
  background-color: var(--primary);
}
.hero-terminal__title {
  margin: 0;
  max-width: 760px;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  font-size: clamp(40px, 5.5vw, 86px);
  font-weight: 700;
  line-height: 1.05;
  color: var(--foreground, var(--text));
  animation: carmine-glitch-shadow 7s ease infinite 2s;
}
.hero-terminal__title:hover {
  cursor: default;
  animation: carmine-glitch-h1 900ms ease-in-out infinite;
}
.hero-terminal__lead {
  max-width: 640px;
  margin: 16px 0 0;
  font-size: 17px;
  line-height: 1.65;
  color: var(--text-soft, var(--muted-foreground));
}
.hero-terminal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.hero-terminal__panel {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  background-color: var(--card);
}
.hero-terminal__panel::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    repeating-linear-gradient(45deg, rgba(124, 92, 255, .025) 0, rgba(124, 92, 255, .025) 1px, transparent 1px, transparent 9px),
    repeating-linear-gradient(-45deg, rgba(0, 229, 255, .018) 0, rgba(0, 229, 255, .018) 1px, transparent 1px, transparent 9px);
}
.hero-terminal__panel-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--border);
  background-color: var(--secondary);
}
.hero-terminal__dots {
  display: flex;
  align-items: center;
  gap: 6px;
}
.hero-terminal__dot {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 9999px;
}
.hero-terminal__dot--close { background-color: #ff5f57; }
.hero-terminal__dot--min { background-color: #febc2e; }
.hero-terminal__dot--max { background-color: #28c840; }
.hero-terminal__label {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.hero-terminal__body {
  position: relative;
  padding: 14px 16px;
  background-color: var(--term-bg);
  color: var(--term-text);
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 13px;
  line-height: 1.85;
}
.hero-terminal__body::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(0deg, rgba(0, 255, 136, .012) 0, rgba(0, 255, 136, .012) 1px, transparent 1px, transparent 3px);
}
.hero-terminal__line {
  position: relative;
  display: flex;
  gap: 10px;
}
.hero-terminal__prompt { color: var(--green); }
.hero-terminal__indent {
  display: inline-block;
  flex-shrink: 0;
  width: 2ch;
}
.hero-terminal__text--ok { color: var(--green); }
.hero-terminal__text--info { color: var(--cyan); }
.hero-terminal__text--err { color: var(--destructive); }
.hero-terminal__text--muted { color: var(--muted-foreground); }
.hero-terminal__cursor {
  display: inline-block;
  width: 7px;
  height: 14px;
  background-color: var(--green);
  animation: carmine-blink 900ms step-end infinite;
}
.hero-terminal__metrics {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--border);
}
.hero-terminal__metric {
  padding: 14px;
}
.hero-terminal__metric--border { border-right: 1px solid var(--border); }
.hero-terminal__metric strong {
  display: block;
  margin-bottom: 4px;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  font-size: 26px;
  line-height: 1;
  color: var(--foreground);
}
.hero-terminal__metric span {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}

@media (prefers-reduced-motion: reduce) {
  .hero-terminal__title,
  .hero-terminal__title:hover,
  .hero-terminal__cursor {
    animation: none;
  }
}
</style>
