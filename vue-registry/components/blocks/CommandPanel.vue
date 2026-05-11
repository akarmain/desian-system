<template>
  <div class="cp-root">
    <!-- Title bar -->
    <div v-if="showDots || label || $slots.chip" class="cp-bar">
      <div v-if="showDots" class="cp-dots" aria-hidden="true">
        <i class="cp-dot cp-dot--close" />
        <i class="cp-dot cp-dot--min" />
        <i class="cp-dot cp-dot--max" />
      </div>
      <span v-else aria-hidden="true" />

      <span class="cp-label">{{ label }}</span>

      <slot name="chip">
        <span aria-hidden="true" />
      </slot>
    </div>

    <!-- Terminal body -->
    <div class="cp-body">
      <div
        v-for="(line, i) in lines"
        :key="`${i}-${line.text}`"
        class="cp-line"
      >
        <span v-if="line.prompt" class="cp-prompt">{{ line.prompt }}</span>
        <span v-else-if="line.indent" class="cp-indent" aria-hidden="true" />
        <span :class="['cp-text', line.status && `cp-text--${line.status}`]">
          {{ line.text }}
        </span>
      </div>

      <!-- Custom content slot (live output, interactive) -->
      <slot />

      <!-- Blinking cursor -->
      <div v-if="cursor" class="cp-line" aria-hidden="true">
        <span class="cp-prompt">$</span>
        <span class="cp-cursor" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CommandPanelLine } from '../../lib/types'

interface Props {
  label?: string
  lines?: CommandPanelLine[]
  cursor?: boolean
  showDots?: boolean
}

withDefaults(defineProps<Props>(), {
  label: '',
  lines: () => [],
  cursor: true,
  showDots: true,
})
</script>

<style scoped>
/* Root — CRT scan-line overlay via ::after */
.cp-root {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--input, var(--border));
  border-radius: 0;
}
.cp-root::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    0deg,
    color-mix(in srgb, var(--green, #00ff88) 8%, transparent) 0,
    color-mix(in srgb, var(--green, #00ff88) 8%, transparent) 1px,
    transparent 1px,
    transparent 3px
  );
  z-index: 1;
}

/* Title bar */
.cp-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px;
  background-color: var(--secondary, var(--surface-2));
  border-bottom: 1px solid var(--input, var(--border));
}

/* macOS-style dots (decorative) */
.cp-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}
.cp-dot {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 9999px; /* pill exception for system UI dots */
}
.cp-dot--close { background-color: #ff5f57; }
.cp-dot--min   { background-color: #febc2e; }
.cp-dot--max   { background-color: #28c840; }

/* Label */
.cp-label {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted-foreground, var(--muted));
}

/* Terminal body */
.cp-body {
  position: relative;
  z-index: 2; /* above CRT overlay */
  background-color: var(--term-bg, #030308);
  padding: 14px 16px;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 13px;
  line-height: 1.85;
  color: var(--term-text, #aaa8c8);
}

/* Lines */
.cp-line {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.cp-prompt {
  flex-shrink: 0;
  color: var(--green, #00ff88);
}
.cp-indent {
  display: inline-block;
  width: 2ch;
  flex-shrink: 0;
}
.cp-text { color: inherit; }
.cp-text--ok   { color: var(--green, #00ff88); }
.cp-text--info { color: var(--cyan, #00e5ff); }
.cp-text--err  { color: var(--destructive, #ff3b5c); }
.cp-text--muted { color: var(--muted-foreground, var(--muted)); }

/* Blinking cursor */
.cp-cursor {
  display: inline-block;
  width: 7px;
  height: 14px;
  background-color: var(--green, #00ff88);
  vertical-align: bottom;
  animation: cp-blink 900ms step-end infinite;
}
@keyframes cp-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .cp-cursor { animation: none; }
}
</style>
