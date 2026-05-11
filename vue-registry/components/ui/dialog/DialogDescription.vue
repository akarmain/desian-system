<template>
  <DialogDescription class="dialog-description" v-bind="$attrs"><slot /></DialogDescription>
</template>

<script setup lang="ts">
import { DialogDescription } from 'reka-ui'
defineOptions({ inheritAttrs: false })
</script>

<style scoped>
.dialog-description {
  font-size: 14px;
  color: var(--muted-foreground, var(--muted));
  line-height: 1.5;
  margin: 0;
}
</style>
