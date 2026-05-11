<template>
  <component :is="as" class="card-title">
    <slot />
  </component>
</template>

<script setup lang="ts">
interface Props {
  as?: 'h1' | 'h2' | 'h3' | 'h4'
}
withDefaults(defineProps<Props>(), { as: 'h3' })
</script>

<style scoped>
.card-title {
  font-size: 18px;
  font-weight: 600;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  color: var(--card-foreground, var(--text));
  line-height: 1.25;
  margin: 0;
}
</style>
