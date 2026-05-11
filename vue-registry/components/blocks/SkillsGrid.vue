<template>
  <section class="sg-root">
    <!-- Header -->
    <div v-if="kicker || title || description" class="sg-header">
      <div class="sg-header__left">
        <div v-if="kicker" class="sg-kicker">
          <span class="sg-kicker__line" aria-hidden="true" />
          {{ kicker }}
        </div>
        <h2 v-if="title" class="sg-title">{{ title }}</h2>
      </div>
      <p v-if="description" class="sg-description">{{ description }}</p>
    </div>

    <!-- Grid -->
    <div class="sg-grid" :data-cols="columns">
      <article
        v-for="(item, index) in items"
        :key="item.name"
        :class="[
          'sg-cell',
          !isEdgeRight(index) && 'sg-cell--border-right',
          !isLastRow(index) && 'sg-cell--border-bottom',
        ]"
      >
        <slot name="item" :item="item" :tone="item.tone ?? 'default'">
          <div class="sg-cell__head">
            <h4 :class="['sg-cell__name', `sg-cell__name--${item.tone ?? 'default'}`]">
              {{ item.name }}
            </h4>
            <span v-if="item.level" class="sg-cell__level">{{ item.level }}</span>
          </div>
          <p v-if="item.meta" class="sg-cell__meta">{{ item.meta }}</p>
        </slot>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SkillEntry } from '../../lib/types'

interface Props {
  kicker?: string
  title?: string
  description?: string
  items: SkillEntry[]
  columns?: 2 | 3 | 4
}

const props = withDefaults(defineProps<Props>(), {
  kicker: '',
  title: '',
  description: '',
  columns: 3,
})

// Right edge: last cell in each row (no right border needed)
const isEdgeRight = (index: number) => (index + 1) % props.columns === 0

// Last row: cells that shouldn't have a bottom border
// Works for any column count including when items.length % columns === 0
const isLastRow = (index: number) =>
  index >= props.items.length - (props.items.length % props.columns || props.columns)
</script>

<style scoped>
.sg-root {
  border-top: 1px solid var(--input, var(--border));
  padding-top: 64px;
  padding-bottom: 64px;
}

/* Header */
.sg-header {
  display: grid;
  align-items: end;
  gap: 24px;
  margin-bottom: 40px;
}
@media (min-width: 640px) {
  .sg-header { grid-template-columns: 1fr auto; }
}

.sg-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--primary);
  margin-bottom: 12px;
}
.sg-kicker__line {
  display: block;
  width: 18px;
  height: 2px;
  background-color: var(--primary);
}

.sg-title {
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  font-size: 24px;
  font-weight: 700;
  color: var(--foreground, var(--text));
  margin: 0;
  line-height: 1.25;
}

.sg-description {
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted-foreground, var(--muted));
  max-width: 28rem;
  margin: 0;
}

/* Grid — collapse borders via shared edges */
.sg-grid {
  display: grid;
  grid-template-columns: 1fr;
  border: 1px solid var(--input, var(--border));
}
@media (min-width: 640px) {
  .sg-grid[data-cols='2'] { grid-template-columns: repeat(2, 1fr); }
  .sg-grid[data-cols='3'] { grid-template-columns: repeat(2, 1fr); }
  .sg-grid[data-cols='4'] { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .sg-grid[data-cols='3'] { grid-template-columns: repeat(3, 1fr); }
  .sg-grid[data-cols='4'] { grid-template-columns: repeat(4, 1fr); }
}

/* Cell */
.sg-cell {
  padding: 16px;
  transition: background-color var(--motion-fast, 80ms);
}
.sg-cell:hover {
  background-color: var(--primary-soft, rgba(124, 92, 255, .08));
}
.sg-cell--border-right  { border-right: 1px solid var(--input, var(--border)); }
.sg-cell--border-bottom { border-bottom: 1px solid var(--input, var(--border)); }

/* Cell content */
.sg-cell__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}

.sg-cell__name {
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  font-size: 15px;
  font-weight: 700;
  margin: 0;
  line-height: 1.3;
}
.sg-cell__name--default { color: var(--foreground, var(--text)); }
.sg-cell__name--primary { color: var(--primary); }
.sg-cell__name--accent  { color: var(--accent, var(--cyan)); }

.sg-cell__level {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 500;
  font-family: var(--font-mono, monospace);
  background-color: var(--secondary, var(--surface-2));
  color: var(--muted-foreground, var(--muted));
  border: 1px solid var(--input, var(--border));
  white-space: nowrap;
  flex-shrink: 0;
}

.sg-cell__meta {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 12px;
  line-height: 1.55;
  color: var(--muted-foreground, var(--muted));
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sg-cell { transition: none; }
}
</style>
