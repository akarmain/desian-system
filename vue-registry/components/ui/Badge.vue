<template>
  <span :class="['badge', `badge--${variant}`]">
    <slot />
  </span>
</template>

<script setup lang="ts">
import type { BadgeVariant } from '../../lib/types'

interface Props {
  variant?: BadgeVariant
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 0;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  white-space: nowrap;
  border: 1px solid transparent;
  line-height: 1.6;
}

.badge--default {
  background-color: var(--secondary, var(--surface-2));
  color: var(--foreground, var(--text));
  border-color: var(--input, var(--border));
}

.badge--primary {
  background-color: var(--primary);
  color: var(--primary-foreground, #fff);
  border-color: var(--primary);
}

.badge--accent {
  background-color: var(--accent);
  color: var(--accent-foreground, #000);
  border-color: var(--accent);
}

.badge--muted {
  background-color: var(--muted-bg, var(--secondary));
  color: var(--muted-foreground, var(--muted));
  border-color: var(--input, var(--border));
}

.badge--terminal {
  background-color: var(--card, var(--surface));
  color: var(--muted-foreground, var(--term-text, #aaa8c8));
  border-color: var(--input, var(--border));
  font-family: var(--font-pixel, 'VT323', monospace);
  letter-spacing: 0.04em;
}

.badge--success {
  background-color: color-mix(in srgb, var(--green, #00ff88) 15%, transparent);
  color: var(--green, #00aa55);
  border-color: color-mix(in srgb, var(--green, #00ff88) 40%, transparent);
}

.badge--warning {
  background-color: color-mix(in srgb, var(--amber, #ffb800) 15%, transparent);
  color: var(--amber, #cc8800);
  border-color: color-mix(in srgb, var(--amber, #ffb800) 40%, transparent);
}

.badge--destructive {
  background-color: color-mix(in srgb, var(--destructive, #ff3b5c) 15%, transparent);
  color: var(--destructive, #dd1144);
  border-color: color-mix(in srgb, var(--destructive, #ff3b5c) 40%, transparent);
}
</style>
