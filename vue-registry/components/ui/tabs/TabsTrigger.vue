<template>
  <TabsTrigger
    v-bind="$attrs"
    class="tabs-trigger"
    :value="value"
    :disabled="disabled"
  >
    <slot />
  </TabsTrigger>
</template>

<script setup lang="ts">
import { TabsTrigger, type StringOrNumber } from 'reka-ui'
defineOptions({ inheritAttrs: false })

interface Props {
  value: StringOrNumber
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})
</script>

<style scoped>
.tabs-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  color: var(--muted-foreground, var(--muted));
  background-color: transparent;
  border: none;
  border-radius: 0;
  cursor: pointer;
  transition: color var(--motion-fast, 80ms), background-color var(--motion-fast, 80ms);
  outline: none;
}

.tabs-trigger:hover { color: var(--foreground, var(--text)); }

/* Active state via Reka's data attribute */
.tabs-trigger[data-state='active'] {
  background-color: var(--background, var(--bg));
  color: var(--foreground, var(--text));
  border: 1px solid var(--input, var(--border));
}

.tabs-trigger:focus-visible {
  outline: 2px solid var(--ring, var(--primary));
  outline-offset: -2px;
}

.tabs-trigger:disabled {
  opacity: 0.5;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .tabs-trigger { transition: none; }
}
</style>
