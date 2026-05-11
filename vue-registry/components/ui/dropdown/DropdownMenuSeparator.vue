<template>
  <DropdownMenuSeparator class="dd-separator" />
</template>

<script setup lang="ts">
import { DropdownMenuSeparator } from 'reka-ui'
</script>

<style scoped>
.dd-separator {
  height: 1px;
  background-color: var(--input, var(--border));
  margin: 4px 0;
}
</style>
