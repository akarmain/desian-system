# Carmine — Components

Every component below is shipped as a typed React module with `class-variance-authority`-driven variants.

## Button

```tsx
import { Button } from '@/components/ui/button';

<Button>Send brief</Button>
<Button variant="outline">View tokens</Button>
<Button variant="terminal">[ TERMINAL ]</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="destructive">Delete</Button>
<Button variant="accent">Sync</Button>

<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="settings"><Cog /></Button>

<Button loading>Submitting</Button>
<Button leftIcon={<Plus />}>Add</Button>
<Button asChild><a href="/work">Work</a></Button>
```

| Variant       | When to use                                               |
| ------------- | --------------------------------------------------------- |
| `default`     | The single primary action on a screen.                    |
| `outline`     | All secondary actions.                                    |
| `ghost`       | Tertiary actions in toolbars and within compact UIs.      |
| `terminal`    | Pixel-font CTA. One per page max — saved for moments.     |
| `accent`      | Cyan emphasis (sync, "live" actions). Use sparingly.      |
| `destructive` | Delete, irreversible actions only.                        |

Sizes: `sm` (28px), `md` (38px, default), `lg` (48px), `icon` (38×38px).

## Card

```tsx
import {
  Card, CardHeader, CardTitle, CardDescription,
  CardContent, CardFooter,
} from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Creator CRM</CardTitle>
    <Badge variant="success">Live</Badge>
  </CardHeader>
  <CardDescription>Pipeline for solo creators.</CardDescription>
  <CardContent>…</CardContent>
  <CardFooter><Button variant="outline" size="sm">View</Button></CardFooter>
</Card>
```

Variants: `default` (faint internal grid), `glass` (translucent + blur),
`terminal` (CRT scan-lines + terminal text), `elevated` (default glow).

## Input

```tsx
import { Input } from '@/components/ui/input';

<Input placeholder="landing / crm / parser" />
<Input variant="search" placeholder="Search…" />
<Input variant="command" placeholder="Type a command…" />
<Input aria-invalid="true" defaultValue="0" />
```

The focus state is an inset 3px rail in `--ring` — no soft halo.
`aria-invalid="true"` automatically switches the rail to `--destructive`.

## Badge

```tsx
import { Badge } from '@/components/ui/badge';

<Badge>Default</Badge>
<Badge variant="primary">Primary</Badge>
<Badge variant="accent">Accent</Badge>
<Badge variant="success">Live</Badge>
<Badge variant="warning">Review</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="muted">Muted</Badge>
<Badge variant="terminal">[ V3.0 ]</Badge>
```

## Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

<Tabs defaultValue="build">
  <TabsList>
    <TabsTrigger value="build">Build</TabsTrigger>
    <TabsTrigger value="design">Design</TabsTrigger>
    <TabsTrigger value="ship">Ship</TabsTrigger>
  </TabsList>
  <TabsContent value="build">Full-stack, API, data flows.</TabsContent>
  <TabsContent value="design">Visual direction, components.</TabsContent>
  <TabsContent value="ship">Deploy, analytics, monitoring.</TabsContent>
</Tabs>
```

Active triggers receive a primary inset underline + soft primary tint.

## Dialog

```tsx
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from '@/components/ui/dialog';

<Dialog>
  <DialogTrigger asChild><Button>Open brief</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Project intake</DialogTitle>
    </DialogHeader>
    <div className="px-[18px] py-3.5 grid gap-3.5">
      <DialogDescription>
        Sharp corners, strong focus, minimal noise.
      </DialogDescription>
      <Input placeholder="Project name" />
    </div>
    <DialogFooter>
      <DialogClose asChild><Button>Send brief</Button></DialogClose>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## DropdownMenu

```tsx
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuShortcut,
} from '@/components/ui/dropdown-menu';

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Actions</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Create case<DropdownMenuShortcut>⌘N</DropdownMenuShortcut></DropdownMenuItem>
    <DropdownMenuItem>Duplicate<DropdownMenuShortcut>⌘D</DropdownMenuShortcut></DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive>Delete<DropdownMenuShortcut>⌫</DropdownMenuShortcut></DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Tooltip

```tsx
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';

<TooltipProvider delayDuration={150}>
  <Tooltip>
    <TooltipTrigger asChild><Button variant="outline" size="sm">Hover</Button></TooltipTrigger>
    <TooltipContent>Sharp tooltip. Zero border-radius.</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

Wrap your app once with `<TooltipProvider>` near the root.

---

## Accessibility checklist (per component)

- All interactive elements have a `focus-visible` ring on `--ring`.
- `Button` exposes a `loading` prop that sets `aria-busy="true"` and a spinner.
- `Tabs`, `Dialog`, `DropdownMenu`, `Tooltip` are Radix primitives — the keyboard
  flow (Tab, Shift+Tab, Esc, Arrow keys) works out of the box.
- All animations are wrapped in `motion-reduce:animate-none` /
  `motion-reduce:transition-none`, in addition to the global reduced-motion guard.
