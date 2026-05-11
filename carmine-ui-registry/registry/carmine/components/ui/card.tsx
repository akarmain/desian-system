'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Carmine Card.
 *
 * Sharp, lined containers with optional terminal CRT or glass treatments.
 * Default variant carries a faint internal grid; terminal variant adds
 * scan-lines + dark term background.
 */
const cardVariants = cva(
  [
    'flex flex-col gap-5 p-6',
    'border bg-[var(--card)] text-[var(--card-foreground)]',
    'transition-[border-color] duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
  ].join(' '),
  {
    variants: {
      variant: {
        default: [
          'border-[var(--border)] hover:border-[var(--border-hi)]',
          // Internal 20px violet grid — barely there, technical feel.
          '[background-image:linear-gradient(rgba(124,92,255,.018)_1px,transparent_1px),linear-gradient(90deg,rgba(124,92,255,.018)_1px,transparent_1px)]',
          '[background-size:20px_20px]',
        ].join(' '),
        glass: [
          'border-[var(--border-hi)]',
          'bg-[color-mix(in_srgb,var(--card)_72%,transparent)]',
          'backdrop-blur-xl',
        ].join(' '),
        terminal: [
          'relative overflow-hidden',
          'border-[var(--border)] bg-[var(--term-bg)] text-[var(--term-text)]',
          'font-mono',
          // CRT scan-lines via after-pseudo-equivalent: use ring-style overlay
          "after:content-[''] after:pointer-events-none after:absolute after:inset-0",
          'after:bg-[repeating-linear-gradient(0deg,rgba(0,255,136,.012)_0,rgba(0,255,136,.012)_1px,transparent_1px,transparent_3px)]',
        ].join(' '),
        elevated: [
          'border-[var(--border-hi)] shadow-[var(--shadow-glow-sm)]',
          'hover:shadow-[var(--shadow-glow)]',
        ].join(' '),
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-between gap-3', className)}
      {...props}
    />
  ),
);
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'font-display font-bold text-[20px] leading-[1.05] text-[var(--foreground)]',
        className,
      )}
      {...props}
    />
  ),
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-[13px] text-[var(--muted-foreground)]', className)}
      {...props}
    />
  ),
);
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('relative', className)} {...props} />
  ),
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-wrap items-center gap-2', className)}
      {...props}
    />
  ),
);
CardFooter.displayName = 'CardFooter';

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
};
