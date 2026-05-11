<template>
  <TabsContent v-bind="$attrs" class="tabs-content" :value="value" :force-mount="forceMount">
    <slot />
  </TabsContent>
</template>

<script setup lang="ts">
import { TabsContent, type StringOrNumber } from 'reka-ui'
defineOptions({ inheritAttrs: false })

interface Props {
  value: StringOrNumber
  forceMount?: boolean
}

withDefaults(defineProps<Props>(), {
  forceMount: false,
})
</script>

<style scoped>
.tabs-content {
  outline: none;
  animation: tab-fade-in var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}
.tabs-content:focus-visible { outline: 2px solid var(--ring, var(--primary)); }

@keyframes tab-fade-in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .tabs-content { animation: none; } }
</style>
