<template>
  <TabsList class="tabs-list" v-bind="$attrs"><slot /></TabsList>
</template>

<script setup lang="ts">
import { TabsList } from 'reka-ui'
defineOptions({ inheritAttrs: false })
</script>

<style scoped>
.tabs-list {
  display: inline-flex;
  align-items: center;
  background-color: var(--secondary, var(--surface-2));
  border: 1px solid var(--input, var(--border));
  border-radius: 0;
  padding: 2px;
  gap: 2px;
}
</style>
