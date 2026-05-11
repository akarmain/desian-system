'use client';

import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

/**
 * Carmine Tooltip.
 *
 * Tight, sharp tooltip with a hairline border and dark elevated panel.
 * No floaty soft-shadow halo — the border does the work.
 */
const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      'z-50 max-w-[220px] px-2.5 py-1.5',
      'border border-[var(--border-hi)] bg-[var(--popover)] text-[var(--popover-foreground)]',
      'font-body text-[12px] leading-snug',
      'shadow-[0_8px_24px_rgba(0,0,0,.4)]',
      'data-[state=delayed-open]:animate-[carmine-fade-up_180ms_cubic-bezier(.2,.8,.2,1)]',
      'data-[state=closed]:opacity-0',
      'motion-reduce:animate-none',
      className,
    )}
    {...props}
  />
));
TooltipContent.displayName = 'TooltipContent';

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
