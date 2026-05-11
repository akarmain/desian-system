<template>
  <!-- TooltipProvider должен быть один на app-уровне (в app.vue или layout). -->
  <!-- Здесь он обёрнут для удобства single-component использования,      -->
  <!-- но для производительности лучше вынести на уровень выше.           -->
  <TooltipProvider :delay-duration="delayDuration" :skip-delay-duration="0">
    <TooltipRoot>
      <TooltipTrigger as-child>
        <slot name="trigger" />
      </TooltipTrigger>

      <TooltipPortal>
        <TooltipContent
          :side="side"
          :side-offset="sideOffset"
          :align="align"
          class="tt-content"
        >
          <slot />
          <TooltipArrow class="tt-arrow" />
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>

<script setup lang="ts">
import {
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  TooltipArrow,
} from 'reka-ui'
import type { TooltipSide } from '../../lib/types'

interface Props {
  side?: TooltipSide
  sideOffset?: number
  align?: 'start' | 'center' | 'end'
  delayDuration?: number
}

withDefaults(defineProps<Props>(), {
  side: 'top',
  sideOffset: 6,
  align: 'center',
  delayDuration: 400,
})
</script>

<style scoped>
.tt-content {
  background-color: var(--popover, var(--bg2));
  color: var(--popover-foreground, var(--text));
  border: 1px solid var(--border-hi, var(--border));
  border-radius: 0;
  padding: 5px 10px;
  font-size: 12px;
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  line-height: 1.4;
  max-width: 280px;
  box-shadow: var(--ds-shadow-toast);
  z-index: var(--ds-z-toast, 80);
  outline: none;

  animation: tt-in var(--motion-fast, 80ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}

.tt-content[data-state='closed'] {
  animation: tt-out var(--motion-fast, 80ms) forwards;
}

@keyframes tt-in  { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
@keyframes tt-out { to   { opacity: 0; } }

.tt-arrow {
  fill: var(--border-hi, var(--border));
}

@media (prefers-reduced-motion: reduce) {
  .tt-content { animation: none; }
}
</style>
