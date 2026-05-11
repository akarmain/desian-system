<template>
  <DialogTitle class="dialog-title" v-bind="$attrs"><slot /></DialogTitle>
</template>

<script setup lang="ts">
import { DialogTitle } from 'reka-ui'
defineOptions({ inheritAttrs: false })
</script>

<style scoped>
.dialog-title {
  font-size: 18px;
  font-weight: 600;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  color: var(--foreground, var(--text));
  margin: 0;
  line-height: 1.25;
}
</style>
