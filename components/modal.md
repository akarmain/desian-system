# Dialog / Modal Component

Modal dialog for confirmations, forms, or important information. Prevents interaction with page behind overlay, manages focus, and supports keyboard dismissal.

## Purpose

- **Confirmation dialogs:** "Are you sure?" prompts
- **Forms:** Input collection in isolated context
- **Alerts:** Important information requiring acknowledgement
- **Content reveal:** Show detailed information on demand

## Subcomponents

- **Dialog / DialogRoot:** Container
- **DialogTrigger:** Element that opens dialog
- **DialogContent:** Dialog panel
- **DialogHeader:** Top section (optional)
- **DialogTitle:** Heading
- **DialogDescription:** Description text
- **DialogFooter:** Bottom section with actions
- **DialogClose:** Close button

## React Usage

```tsx
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

// Basic confirmation
<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">Delete</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete Project?</DialogTitle>
      <DialogDescription>
        This action cannot be undone.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="ghost">Cancel</Button>
      </DialogClose>
      <Button variant="destructive">Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// Form in dialog
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button>Add Project</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create Project</DialogTitle>
    </DialogHeader>
    <form onSubmit={handleSubmit}>
      <Input placeholder="Project name" />
      <DialogFooter>
        <Button type="submit">Create</Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>
```

## Vue Usage

```vue
<template>
  <!-- Basic confirmation -->
  <Dialog>
    <DialogTrigger as-child>
      <Button variant="destructive">Delete</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete Project?</DialogTitle>
        <DialogDescription>
          This action cannot be undone.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose as-child>
          <Button variant="ghost">Cancel</Button>
        </DialogClose>
        <Button variant="destructive">Delete</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>

  <!-- Form in dialog -->
  <Dialog v-model:open="isOpen">
    <DialogTrigger as-child>
      <Button>Add Project</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Create Project</DialogTitle>
      </DialogHeader>
      <form @submit="handleSubmit">
        <Input placeholder="Project name" />
        <DialogFooter>
          <Button type="submit">Create</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/carmine/ui/Dialog.vue'
import { Button } from '@/components/carmine/ui/Button.vue'
import { Input } from '@/components/carmine/ui/Input.vue'

const isOpen = ref(false)

function handleSubmit(e: Event) {
  e.preventDefault()
  // handle form submission
  isOpen.value = false
}
</script>
```

## Behavior

- **Overlay:** Blocks interaction with page behind
- **Focus trap:** Keeps focus within dialog
- **Escape key:** Closes dialog
- **Click outside:** Closes dialog (configurable)
- **Automatic close button:** Built into header

## Accessibility

- ✅ **Semantic:** `role="dialog"` + `aria-modal="true"`
- ✅ **Label:** Title linked via `aria-labelledby`
- ✅ **Description:** Description linked via `aria-describedby`
- ✅ **Focus management:** Focus trapped, returns to trigger on close
- ✅ **Keyboard:** Escape closes, Tab cycles through elements
- ✅ **ARIA live regions:** Important updates announced

## When to Use

- ✅ Confirmation dialogs
- ✅ Form input
- ✅ Important alerts
- ✅ Content on demand
- ❌ Page navigation → use routes instead
- ❌ Subtle notifications → use Toast component

## Examples

### Confirmation

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">Delete Forever</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm Deletion</DialogTitle>
    </DialogHeader>
    <p>Are you sure? This cannot be undone.</p>
    <DialogFooter>
      <DialogClose>Cancel</DialogClose>
      <Button variant="destructive">Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Form

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger>New User</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Add User</DialogTitle>
    </DialogHeader>
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input placeholder="Email" type="email" />
      <Input placeholder="Password" type="password" />
      <DialogFooter>
        <Button type="submit">Add</Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>
```

## Related Components

- **Alert Dialog:** For destructive confirmations
- **Drawer:** Side panel alternative
- **Toast:** Non-blocking notifications
- **Button:** Dialog trigger and actions

## Changelog

- **v1.0.0:** Initial release with full focus management and ARIA support
