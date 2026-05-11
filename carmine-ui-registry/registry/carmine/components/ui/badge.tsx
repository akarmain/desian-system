'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Carmine Badge.
 *
 * Tiny, dense, mono-uppercase status chip.
 * `terminal` = pixel font for retro/CLI surfaces.
 */
const badgeVariants = cva(
  [
    'inline-flex items-center gap-1',
    'min-h-[22px] px-2.5',
    'border font-mono font-bold tracking-[0.06em]',
    'text-[10px] uppercase leading-none',
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]',
        accent:  'border-[var(--cyan)] bg-[var(--cyan-soft)] text-[var(--cyan)]',
        muted:   'border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]',
        terminal:[
          'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]',
          'font-pixel normal-case tracking-[0.05em] text-[12px]',
        ].join(' '),
        primary:    'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]',
        success:    'border-[var(--green)]  bg-[var(--green-soft)]  text-[var(--green)]',
        warning:    'border-[var(--amber)]  bg-[var(--amber-soft)]  text-[var(--amber)]',
        destructive:'border-[var(--destructive)] bg-[var(--danger-soft)] text-[var(--destructive)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  ),
);
Badge.displayName = 'Badge';

export { Badge, badgeVariants };
