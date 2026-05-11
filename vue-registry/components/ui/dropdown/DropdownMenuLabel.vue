<template>
  <DropdownMenuLabel class="dd-label" v-bind="$attrs"><slot /></DropdownMenuLabel>
</template>

<script setup lang="ts">
import { DropdownMenuLabel } from 'reka-ui'
defineOptions({ inheritAttrs: false })
</script>

<style scoped>
.dd-label {
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted-foreground, var(--muted));
}
</style>
