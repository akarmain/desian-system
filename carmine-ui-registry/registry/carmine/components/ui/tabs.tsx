'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

/**
 * Carmine Tabs.
 *
 * Mono uppercase triggers. Active tab gets a primary inset underline
 * (`shadow-[inset_0_-2px_0_var(--primary)]`) and a faint primary tint.
 */

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn('flex gap-0.5', className)}
    {...props}
  />
));
TabsList.displayName = 'TabsList';

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex items-center min-h-[34px] px-3',
      'border border-transparent bg-transparent text-[var(--muted-foreground)]',
      'font-mono font-bold uppercase tracking-[0.04em] text-[11px] leading-none',
      'cursor-pointer transition-all duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
      'hover:border-[var(--border)] hover:text-[var(--foreground)] hover:bg-[var(--card)]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]',
      'data-[state=active]:border-[var(--primary)] data-[state=active]:text-[var(--foreground)]',
      'data-[state=active]:bg-[var(--primary-soft)]',
      'data-[state=active]:shadow-[inset_0_-2px_0_var(--primary)]',
      'motion-reduce:transition-none',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = 'TabsTrigger';

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'p-[18px] border border-t-0 border-[var(--border)] bg-[var(--card)]',
      'text-[14px] text-[var(--muted-foreground)]',
      'data-[state=active]:animate-[carmine-fade-up_320ms_cubic-bezier(.2,.8,.2,1)]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]',
      'motion-reduce:animate-none',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = 'TabsContent';

export { Tabs, TabsList, TabsTrigger, TabsContent };
