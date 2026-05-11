# Input Component

Text input field for user data entry. Supports multiple input types with variants for different contexts.

## Purpose

- **Text input:** Email, username, search, password
- **Form fields:** Part of forms and data collection
- **Search:** Built-in search variant with prepared styling
- **Command mode:** Minimal variant for command palettes

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `string` | `'text'` | HTML input type (text, email, password, number, etc.) |
| `placeholder` | `string` | — | Input placeholder text |
| `value` (React) / `modelValue` (Vue) | `string` | — | Input value |
| `variant` | `'default' \| 'command' \| 'search'` | `'default'` | Visual style |
| `disabled` | `boolean` | `false` | Disables input |
| `readonly` | `boolean` | `false` | Read-only mode |
| `invalid` | `boolean` | `false` | Error state styling |
| `id` | `string` | — | Input ID (for label association) |
| `name` | `string` | — | Form field name |
| `autocomplete` | `string` | `'off'` | Autocomplete hint |

## Variants

| Variant | Style | Use Case |
|---------|-------|----------|
| `default` | Standard bordered input with inset focus rail | Regular form fields |
| `command` | Minimal, no border, compact | Command palettes, filters |
| `search` | Has left padding for icon | Search inputs with magnifying glass |

## React Usage

```tsx
import { Input } from "@/components/ui/input"

// Basic
<Input placeholder="Enter email" type="email" />

// Controlled
const [value, setValue] = useState('')
<Input value={value} onChange={(e) => setValue(e.target.value)} />

// With label
<>
  <label htmlFor="username">Username</label>
  <Input id="username" placeholder="username" />
</>

// Search variant
<Input variant="search" placeholder="Search projects..." />

// Command variant
<Input variant="command" placeholder="Type command..." />

// Error state
<Input
  type="email"
  invalid={hasError}
  aria-invalid={hasError}
  aria-describedby={hasError ? "email-error" : undefined}
/>
{hasError && <span id="email-error">Invalid email format</span>}

// Disabled
<Input disabled placeholder="Cannot edit" />
```

## Vue Usage

```vue
<template>
  <!-- Basic -->
  <Input placeholder="Enter email" type="email" />

  <!-- v-model binding -->
  <Input v-model="email" type="email" placeholder="your@email.com" />

  <!-- With label -->
  <label for="username">Username</label>
  <Input id="username" v-model="username" placeholder="username" />

  <!-- Search variant -->
  <Input
    v-model="search"
    variant="search"
    placeholder="Search projects..."
  />

  <!-- Command variant -->
  <Input
    variant="command"
    placeholder="Type command..."
    @input="handleCommand"
  />

  <!-- Error state -->
  <Input
    type="email"
    v-model="email"
    :invalid="hasError"
    :aria-invalid="hasError"
    :aria-describedby="hasError ? 'email-error' : undefined"
  />
  <span v-if="hasError" id="email-error">Invalid email format</span>

  <!-- Disabled -->
  <Input disabled placeholder="Cannot edit" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@/components/carmine/ui/Input.vue'

const email = ref('')
const username = ref('')
const search = ref('')
const hasError = ref(false)

function handleCommand(event: Event) {
  const target = event.target as HTMLInputElement
  console.log('Command:', target.value)
}
</script>
```

## States

- **Default:** Empty, focused, typing
- **Placeholder:** Hint text shown when empty
- **Filled:** With user input
- **Focused:** Inset focus rail visible
- **Invalid:** Error styling (red border)
- **Disabled:** 50% opacity, not interactive
- **Readonly:** No interaction but visible

## Accessibility

- ✅ **Label association:** Always pair with `<label>` or `aria-label`
- ✅ **Error messaging:** Use `aria-invalid="true"` + `aria-describedby` for error text
- ✅ **Keyboard:** Full keyboard support (Tab, arrow keys, etc.)
- ✅ **Focus:** Visible `:focus-visible` ring
- ✅ **Type hints:** Appropriate `type` attribute (email, password, number, etc.)
- ✅ **Autocomplete:** Sensible defaults (email for email fields, etc.)

**Screen reader example:**

```html
<label for="email">Email address</label>
<input id="email" type="email" aria-invalid="false" />

<!-- With error: -->
<input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
/>
<span id="email-error">Please enter a valid email</span>
```

## When to Use

- ✅ Text, email, password, number input
- ✅ Form fields in general
- ✅ Search boxes
- ✅ Filter inputs
- ❌ Textarea (multi-line) → use Textarea component
- ❌ Select/dropdown → use Select component
- ❌ Toggle on/off → use Switch component

## Examples

### Email Form

```tsx
<div className="space-y-4">
  <label htmlFor="email">Email</label>
  <Input
    id="email"
    type="email"
    placeholder="you@example.com"
  />
</div>
```

### Search with Icon

```tsx
<div className="relative">
  <Input
    variant="search"
    placeholder="Search..."
  />
  <SearchIcon className="absolute right-3 top-2" />
</div>
```

### Error State

```tsx
<Input
  type="password"
  invalid={error}
  aria-describedby={error ? "pwd-error" : undefined}
  placeholder="Password"
/>
{error && <span id="pwd-error" className="text-danger">Password too short</span>}
```

## Variants Comparison

```
default → Standard form field
command → Minimal, for palettes
search  → With left padding for icon
```

## Related Components

- **Form:** Container for multiple inputs
- **Textarea:** Multi-line text input
- **Label:** Associated label element
- **DropdownMenu / Select:** Option selection
- **Button:** Form submission

## Changelog

- **v1.0.0:** Initial release with 3 variants, full ARIA support
