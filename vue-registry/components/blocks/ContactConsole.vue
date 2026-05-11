<template>
  <section class="contact-console">
    <div>
      <div class="contact-console__kicker">
        <span class="contact-console__kicker-line" aria-hidden="true" />
        {{ kicker }}
      </div>
      <h2 class="contact-console__title">{{ title }}</h2>
      <p class="contact-console__description">{{ description }}</p>

      <CommandPanel class="contact-console__panel" label="carmine/contact.session">
        <template #chip>
          <Badge :variant="statusBadge.variant">{{ statusBadge.label }}</Badge>
        </template>
        <template #default>
          <div class="contact-console__line">
            <span class="contact-console__prompt">$</span>
            <span>open --channel=brief</span>
          </div>
          <div class="contact-console__line">
            <span class="contact-console__indent" aria-hidden="true" />
            <span class="contact-console__muted">Awaiting input...</span>
          </div>
          <div class="contact-console__line">
            <span class="contact-console__indent" aria-hidden="true" />
            <span class="contact-console__ok">Encryption: TLS 1.3</span>
          </div>
        </template>
      </CommandPanel>
    </div>

    <form class="contact-console__form" @submit.prevent="submit">
      <div class="contact-console__field">
        <label class="contact-console__label" for="contact-email">Email</label>
        <Input
          id="contact-email"
          v-model="email"
          name="email"
          type="email"
          autocomplete="email"
          required
          :placeholder="emailPlaceholder"
        />
      </div>

      <div class="contact-console__field">
        <label class="contact-console__label" for="contact-brief">Brief</label>
        <textarea
          id="contact-brief"
          v-model="brief"
          class="contact-console__textarea"
          name="brief"
          required
          rows="5"
          :placeholder="briefPlaceholder"
        />
      </div>

      <div class="contact-console__actions">
        <Button type="submit" :loading="status === 'sending'">{{ submitLabel }}</Button>
        <Button type="button" variant="ghost" :disabled="status === 'sending'" @click="clear">
          Clear
        </Button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '../ui/Button.vue'
import Input from '../ui/Input.vue'
import Badge from '../ui/Badge.vue'
import CommandPanel from './CommandPanel.vue'
import type { BadgeVariant } from '../../lib/types'

type ContactStatus = 'idle' | 'sending' | 'sent' | 'error'

interface Props {
  kicker?: string
  title?: string
  description?: string
  emailPlaceholder?: string
  briefPlaceholder?: string
  status?: ContactStatus
  submitLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  kicker: 'Contact',
  title: 'Open a brief.',
  description: 'Send a short note. Reply within one business day.',
  emailPlaceholder: 'you@domain.com',
  briefPlaceholder: 'Project, scope, deadline...',
  status: 'idle',
  submitLabel: 'Transmit brief',
})

const emit = defineEmits<{
  submit: [payload: { email: string; brief: string }]
}>()

const email = ref('')
const brief = ref('')

const statusBadge = computed<{ label: string; variant: BadgeVariant }>(() => {
  switch (props.status) {
    case 'sending': return { label: 'Transmitting...', variant: 'primary' }
    case 'sent': return { label: 'Received', variant: 'success' }
    case 'error': return { label: 'Retry', variant: 'destructive' }
    default: return { label: 'Standby', variant: 'default' }
  }
})

const submit = () => {
  emit('submit', { email: email.value, brief: brief.value })
}

const clear = () => {
  email.value = ''
  brief.value = ''
}
</script>

<style scoped>
.contact-console {
  display: grid;
  gap: 24px;
  padding-block: 64px;
  border-top: 1px solid var(--border);
}
@media (min-width: 1024px) {
  .contact-console {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
}
.contact-console__kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--primary);
}
.contact-console__kicker-line {
  display: block;
  width: 18px;
  height: 2px;
  background-color: var(--primary);
}
.contact-console__title {
  margin: 0 0 12px;
  font-family: var(--font-display, var(--font-body, 'Inter', system-ui, sans-serif));
  color: var(--foreground);
}
.contact-console__description {
  max-width: 440px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-soft, var(--muted-foreground));
}
.contact-console__panel { margin-top: 24px; }
.contact-console__line {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.contact-console__prompt,
.contact-console__ok { color: var(--green); }
.contact-console__indent {
  display: inline-block;
  width: 2ch;
  flex-shrink: 0;
}
.contact-console__muted { color: var(--muted-foreground); }
.contact-console__form {
  display: grid;
  gap: 14px;
  padding: 24px;
  border: 1px solid var(--border);
  background-color: var(--card);
}
.contact-console__field {
  display: grid;
  gap: 6px;
}
.contact-console__label {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--text-soft, var(--muted-foreground));
}
.contact-console__textarea {
  width: 100%;
  min-height: 120px;
  resize: vertical;
  border: 1px solid var(--input);
  border-radius: 0;
  background-color: var(--card);
  color: var(--foreground);
  padding: 10px 12px;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 13px;
  line-height: 1.55;
  transition:
    border-color var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1)),
    box-shadow var(--motion-normal, 180ms) var(--ease-carmine, cubic-bezier(.2,.8,.2,1));
}
.contact-console__textarea::placeholder {
  color: var(--subtle, var(--muted-foreground));
}
.contact-console__textarea:focus-visible {
  outline: none;
  border-color: var(--ring);
  box-shadow: inset 3px 0 0 var(--ring);
}
.contact-console__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}
@media (prefers-reduced-motion: reduce) {
  .contact-console__textarea { transition: none; }
}
</style>
