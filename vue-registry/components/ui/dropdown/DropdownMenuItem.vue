<template>
  <DropdownMenuItem
    v-bind="$attrs"
    :class="['dd-item', { 'dd-item--destructive': destructive }]"
  >
    <slot />
    <span v-if="shortcut" class="dd-item__shortcut" aria-hidden="true">{{ shortcut }}</span>
  </DropdownMenuItem>
</template>

<script setup lang="ts">
import { DropdownMenuItem } from 'reka-ui'

defineOptions({ inheritAttrs: false })

interface Props {
  destructive?: boolean
  shortcut?: string
}
withDefaults(defineProps<Props>(), { destructive: false })
</script>

<style scoped>
.dd-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  font-size: 13px;
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  color: var(--foreground, var(--text));
  border-radius: 0;
  cursor: pointer;
  outline: none;
  user-select: none;
  transition: background-color var(--motion-fast, 80ms);
}

.dd-item[data-highlighted] {
  background-color: var(--secondary, var(--surface-2));
  color: var(--foreground, var(--text));
}

.dd-item[data-disabled] {
  opacity: 0.5;
  pointer-events: none;
}

.dd-item--destructive { color: var(--destructive); }
.dd-item--destructive[data-highlighted] {
  background-color: color-mix(in srgb, var(--destructive) 15%, transparent);
}

.dd-item__shortcut {
  margin-left: auto;
  font-size: 11px;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  color: var(--muted-foreground, var(--muted));
}

@media (prefers-reduced-motion: reduce) {
  .dd-item { transition: none; }
}
</style>
