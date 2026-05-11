<template>
  <component
    :is="as"
    :type="type"
    :href="as === 'a' ? href : undefined"
    :target="as === 'a' ? target : undefined"
    :rel="as === 'a' ? rel : undefined"
    :disabled="as === 'button' ? disabled || loading : undefined"
    :aria-busy="loading || undefined"
    :aria-disabled="as !== 'button' && (disabled || loading) ? 'true' : undefined"
    :class="['btn', `btn--${variant}`, `btn--${size}`, { 'btn--loading': loading }]"
    :data-text="variant === 'glitch' ? dataText : undefined"
    v-bind="$attrs"
  >
    <slot v-if="!loading" name="left" />

    <span v-if="loading" class="btn__spinner" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" stroke-width="3" stroke-dasharray="40 60" />
      </svg>
    </span>

    <slot />

    <slot v-if="!loading" name="right" />
  </component>
</template>

<script setup lang="ts">
import type { ButtonVariant, ButtonSize, ButtonType } from '../../lib/types'

defineOptions({ inheritAttrs: false })

interface Props {
  as?: 'button' | 'a'
  variant?: ButtonVariant
  size?: ButtonSize
  type?: ButtonType
  href?: string
  target?: string
  rel?: string
  disabled?: boolean
  loading?: boolean
  dataText?: string
}

withDefaults(defineProps<Props>(), {
  as: 'button',
  variant: 'default',
  size: 'md',
  type: 'button',
  href: undefined,
  target: undefined,
  rel: undefined,
  disabled: false,
  loading: false,
  dataText: undefined,
})
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  white-space: nowrap;
  border-radius: 0;
  font-weight: 500;
  font-size: 14px;
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  border: 1px solid transparent;
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)),
    color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)),
    box-shadow var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}

/* Sizes */
.btn--sm  { height: 28px; padding: 0 12px; font-size: 13px; }
.btn--md  { height: 38px; padding: 0 16px; }
.btn--lg  { height: 48px; padding: 0 20px; font-size: 16px; }
.btn--icon { height: 38px; width: 38px; padding: 0; }

/* Variants */
.btn--default {
  background-color: var(--primary);
  color: var(--primary-foreground, #fff);
}
.btn--default:hover:not(:disabled) { filter: brightness(1.1); }
.btn--default:active:not(:disabled) { filter: brightness(0.9); }

.btn--terminal {
  background-color: var(--card, var(--surface));
  color: var(--foreground, var(--text));
  border-color: var(--input, var(--border));
  font-family: var(--font-pixel, 'VT323', monospace);
  letter-spacing: 0.03em;
}
.btn--terminal:hover:not(:disabled) { background-color: var(--secondary, var(--surface-2)); }

.btn--ghost {
  background-color: transparent;
  color: var(--foreground, var(--text));
}
.btn--ghost:hover:not(:disabled) { background-color: var(--secondary, var(--surface-2)); }

.btn--outline {
  background-color: transparent;
  color: var(--foreground, var(--text));
  border-color: var(--input, var(--border));
}
.btn--outline:hover:not(:disabled) { background-color: var(--secondary, var(--surface-2)); }

.btn--destructive {
  background-color: var(--destructive);
  color: var(--destructive-foreground, #fff);
}
.btn--destructive:hover:not(:disabled) { filter: brightness(1.1); }

.btn--accent {
  background-color: var(--accent);
  color: var(--accent-foreground, #000);
}
.btn--accent:hover:not(:disabled) { filter: brightness(1.1); }

/* States */
.btn:disabled,
.btn[aria-disabled='true'],
.btn--loading { opacity: 0.5; pointer-events: none; }

.btn:focus-visible {
  outline: 2px solid var(--ring, var(--primary));
  outline-offset: 2px;
}

/* Spinner */
.btn__spinner {
  display: inline-flex;
  animation: btn-spin 0.8s linear infinite;
}
@keyframes btn-spin { to { transform: rotate(360deg); } }

/* Glitch variant */
.btn--glitch {
  position: relative;
  background: transparent;
  border-color: var(--primary);
  color: var(--primary);
  isolation: isolate;
  overflow: hidden;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 12px;
}
.btn--glitch::before,
.btn--glitch::after {
  content: attr(data-text);
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  font: 700 12px/1 var(--font-mono, 'JetBrains Mono', monospace);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0;
  pointer-events: none;
}
.btn--glitch::before { color: var(--cyan, #00e5ff); }
.btn--glitch::after  { color: var(--danger, #ff3b5c); }
.btn--glitch:hover:not(:disabled) {
  background: var(--primary-soft, color-mix(in srgb, var(--primary) 12%, transparent));
  border-color: var(--primary);
  color: var(--primary);
  filter: none;
}
.btn--glitch:hover:not(:disabled)::before {
  opacity: 1;
  animation: carmine-glitch-layer-a 0.38s steps(2) infinite;
}
.btn--glitch:hover:not(:disabled)::after {
  opacity: 1;
  animation: carmine-glitch-layer-b 0.38s steps(2) infinite 0.14s;
}

/* Respect user motion preference */
@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
  .btn__spinner { animation: none; }
}
</style>
