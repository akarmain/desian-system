// DropdownMenu compound component barrel
// Reka UI handles all keyboard navigation (arrows, home/end, enter, escape).
//
// Usage:
//   import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
//            DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel }
//     from '@/components/ui/dropdown-menu'
//
// Full example:
//   <DropdownMenu>
//     <DropdownMenuTrigger as-child>
//       <Button variant="outline">Options ▾</Button>
//     </DropdownMenuTrigger>
//     <DropdownMenuContent>
//       <DropdownMenuLabel>My Account</DropdownMenuLabel>
//       <DropdownMenuSeparator />
//       <DropdownMenuItem @select="openSettings">Settings</DropdownMenuItem>
//       <DropdownMenuItem class="dd-destructive" @select="logout">Logout</DropdownMenuItem>
//     </DropdownMenuContent>
//   </DropdownMenu>

export { DropdownMenuRoot as DropdownMenu, DropdownMenuTrigger, DropdownMenuGroup } from 'reka-ui'
export { default as DropdownMenuContent } from './dropdown/DropdownMenuContent.vue'
export { default as DropdownMenuItem } from './dropdown/DropdownMenuItem.vue'
export { default as DropdownMenuLabel } from './dropdown/DropdownMenuLabel.vue'
export { default as DropdownMenuSeparator } from './dropdown/DropdownMenuSeparator.vue'
