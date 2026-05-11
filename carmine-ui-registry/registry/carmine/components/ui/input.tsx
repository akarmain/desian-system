'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Carmine Input.
 *
 * Sharp 1px border. Mono digits. Focus state uses a 3px inset rail
 * in `--ring` instead of a soft halo — keeps the technical feel.
 */
const inputVariants = cva(
  [
    'w-full px-3 min-h-[40px]',
    'border bg-[var(--card)] text-[var(--foreground)]',
    'font-mono text-[13px] leading-none',
    'placeholder:text-[var(--subtle)]',
    'transition-[border-color,box-shadow] duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
    'focus:outline-none focus:border-[var(--ring)]',
    'focus:[box-shadow:inset_3px_0_0_var(--ring)]',
    'focus-visible:outline-none',
    'disabled:opacity-[0.45] disabled:cursor-not-allowed',
    'aria-[invalid=true]:border-[var(--destructive)]',
    'aria-[invalid=true]:[box-shadow:inset_3px_0_0_var(--destructive)]',
    'motion-reduce:transition-none',
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border-[var(--input)]',
        command: [
          'border-transparent bg-transparent px-0',
          'font-body text-[16px] placeholder:text-[var(--muted-foreground)]',
          'focus:[box-shadow:none] focus:border-transparent',
        ].join(' '),
        search: [
          'border-[var(--input)] pl-9',
          // The pl-9 leaves room for a leading icon rendered by the parent.
        ].join(' '),
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(inputVariants({ variant }), className)}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

export { Input, inputVariants };
