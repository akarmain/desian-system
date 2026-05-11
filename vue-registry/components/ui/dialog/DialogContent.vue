<template>
  <DialogPortal>
    <!-- Backdrop -->
    <DialogOverlay class="dialog-overlay" />

    <!-- Panel -->
    <DialogContent v-bind="$attrs" class="dialog-content">
      <!-- Close button -->
      <DialogClose class="dialog-close" :aria-label="closeLabel">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" stroke-linecap="square" />
        </svg>
      </DialogClose>
      <slot />
    </DialogContent>
  </DialogPortal>
</template>

<script setup lang="ts">
import { DialogPortal, DialogOverlay, DialogContent, DialogClose } from 'reka-ui'

defineOptions({ inheritAttrs: false })

interface Props {
  closeLabel?: string
}
withDefaults(defineProps<Props>(), { closeLabel: 'Close dialog' })
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
  z-index: var(--ds-z-overlay, 60);
  animation: overlay-in var(--motion-fast, 80ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}

.dialog-content {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: calc(var(--ds-z-overlay, 60) + 1);
  width: min(560px, calc(100% - 32px));
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  background-color: var(--card, var(--surface));
  color: var(--card-foreground, var(--text));
  border: 1px solid var(--border-hi, var(--border));
  border-radius: 0;
  box-shadow: var(--ds-shadow-modal);
  animation: dialog-in var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
  outline: none;
}

.dialog-close {
  position: absolute;
  top: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 0;
  color: var(--muted-foreground, var(--muted));
  cursor: pointer;
  transition: color var(--motion-fast, 80ms), border-color var(--motion-fast, 80ms);
}
.dialog-close:hover { color: var(--foreground, var(--text)); border-color: var(--input, var(--border)); }
.dialog-close:focus-visible { outline: 2px solid var(--ring, var(--primary)); outline-offset: 2px; }

@keyframes overlay-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes dialog-in {
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.97); }
  to   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .dialog-overlay, .dialog-content { animation: none; }
}
</style>
