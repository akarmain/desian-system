<template>
  <DropdownMenuPortal>
    <DropdownMenuContent
      v-bind="$attrs"
      :side-offset="sideOffset"
      class="dd-content"
    >
      <slot />
    </DropdownMenuContent>
  </DropdownMenuPortal>
</template>

<script setup lang="ts">
import { DropdownMenuPortal, DropdownMenuContent } from 'reka-ui'

defineOptions({ inheritAttrs: false })

interface Props {
  sideOffset?: number
}
withDefaults(defineProps<Props>(), { sideOffset: 4 })
</script>

<style scoped>
.dd-content {
  min-width: 180px;
  background-color: var(--popover, var(--bg2));
  color: var(--popover-foreground, var(--text));
  border: 1px solid var(--border-hi, var(--border));
  border-radius: 0;
  box-shadow: var(--ds-shadow-overlay);
  padding: 4px;
  z-index: var(--ds-z-overlay, 60);
  outline: none;

  /* Enter animation */
  animation: dd-in var(--motion-fast, 80ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
  transform-origin: var(--reka-dropdown-menu-content-transform-origin);
}

@keyframes dd-in {
  from { opacity: 0; transform: scale(0.97); }
  to   { opacity: 1; transform: scale(1); }
}

/* Closed state (Reka sets data-state="closed" before unmounting) */
.dd-content[data-state='closed'] {
  animation: dd-out var(--motion-fast, 80ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)) forwards;
}
@keyframes dd-out {
  to { opacity: 0; transform: scale(0.97); }
}

@media (prefers-reduced-motion: reduce) {
  .dd-content { animation: none; }
}
</style>
