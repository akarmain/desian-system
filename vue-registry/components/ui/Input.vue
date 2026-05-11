<template>
  <input
    :id="id"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :name="name"
    :autocomplete="autocomplete"
    :aria-invalid="invalid || undefined"
    :value="modelValue"
    :class="['input', `input--${variant}`, { 'input--invalid': invalid }]"
    v-bind="$attrs"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<script setup lang="ts">
import type { InputVariant } from '../../lib/types'

defineOptions({ inheritAttrs: false })

interface Props {
  modelValue?: string
  type?: string
  placeholder?: string
  variant?: InputVariant
  disabled?: boolean
  readonly?: boolean
  invalid?: boolean
  id?: string
  name?: string
  autocomplete?: string
}

withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  variant: 'default',
  disabled: false,
  readonly: false,
  invalid: false,
  autocomplete: 'off',
})

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<style scoped>
.input {
  display: block;
  width: 100%;
  height: 38px;
  padding: 0 12px;
  font-size: 14px;
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  background-color: var(--background, var(--bg));
  color: var(--foreground, var(--text));
  border: 1px solid var(--input, var(--border));
  border-radius: 0;
  outline: none;
  transition: border-color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)),
              box-shadow var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}

.input::placeholder {
  color: var(--muted-foreground, var(--muted));
}

.input:focus {
  border-color: var(--ring, var(--primary));
  box-shadow: inset 0 -2px 0 0 var(--ring, var(--primary));
}

.input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.input--invalid {
  border-color: var(--destructive);
}
.input--invalid:focus {
  box-shadow: inset 0 -2px 0 0 var(--destructive);
}

/* Command variant — minimal, borderless */
.input--command {
  background-color: transparent;
  border-color: transparent;
  padding: 0 8px;
}
.input--command:focus {
  border-color: transparent;
  box-shadow: none;
}

/* Search — extra left padding for icon */
.input--search {
  padding-left: 36px;
}

@media (prefers-reduced-motion: reduce) {
  .input { transition: none; }
}
</style>
