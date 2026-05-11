<template>
  <div :class="['card', `card--${variant}`, $attrs.class]" v-bind="attrWithoutClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { CardVariant } from '../../lib/types'

defineOptions({ inheritAttrs: false })

interface Props {
  variant?: CardVariant
}

withDefaults(defineProps<Props>(), { variant: 'default' })

const attrs = useAttrs()
const attrWithoutClass = computed(() => {
  const { class: _, ...rest } = attrs as Record<string, unknown>
  return rest
})
</script>

<style scoped>
.card {
  border-radius: 0;
  border: 1px solid var(--input, var(--border));
  background-color: var(--card, var(--surface));
  color: var(--card-foreground, var(--text));
  position: relative;
  overflow: hidden;
}

/* Grid texture on default variant */
.card--default {
  background-image: linear-gradient(var(--grid-line, rgba(124,92,255,.035)) 1px, transparent 1px),
                    linear-gradient(90deg, var(--grid-line, rgba(124,92,255,.035)) 1px, transparent 1px);
  background-size: 32px 32px;
}

.card--glass {
  background-color: color-mix(in srgb, var(--surface, #0f0f1a) 60%, transparent);
  backdrop-filter: blur(12px);
  border-color: var(--border-hi, #30305a);
}

/* CRT scan-line overlay */
.card--terminal {
  background-color: var(--card, var(--surface));
  border-color: var(--border-hi, #30305a);
}
.card--terminal::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,.04) 3px, rgba(0,0,0,.04) 4px);
  pointer-events: none;
  z-index: 0;
}
.card--terminal > * { position: relative; z-index: 1; }

.card--elevated {
  box-shadow: var(--ds-shadow-overlay, 0 16px 40px rgba(0,0,0,.5));
  border-color: var(--border-hi, #30305a);
}
</style>
