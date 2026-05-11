'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Carmine Button.
 *
 * Mono uppercase letterforms, sharp corners, deliberate motion (180ms).
 * Glow appears on hover only — never as ambient decoration.
 */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-1.5',
    'whitespace-nowrap select-none',
    'font-mono font-bold uppercase tracking-[0.05em]',
    'border transition-all duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-[3px] focus-visible:ring-offset-[var(--background)]',
    'disabled:pointer-events-none disabled:opacity-[0.38]',
    'motion-reduce:transition-none motion-reduce:transform-none',
    "[&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:[stroke-linecap:square]",
  ].join(' '),
  {
    variants: {
      variant: {
        default: [
          'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]',
          'hover:bg-[var(--primary-2)] hover:border-[var(--primary-2)]',
          'hover:shadow-[0_0_22px_var(--primary-glow)]',
          'hover:-translate-y-px active:translate-y-0 active:duration-[60ms]',
        ].join(' '),
        terminal: [
          'border-[var(--primary)] bg-transparent text-[var(--primary)]',
          'font-pixel normal-case tracking-[0.08em] text-[17px]',
          'hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]',
          'hover:shadow-[4px_4px_0_var(--primary-3),0_0_20px_var(--primary-glow)]',
        ].join(' '),
        ghost: [
          'border-transparent bg-transparent text-[var(--muted-foreground)]',
          'hover:border-[var(--border)] hover:text-[var(--foreground)] hover:bg-[var(--card)]',
        ].join(' '),
        outline: [
          'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]',
          'hover:border-[var(--primary)] hover:text-[var(--primary)] hover:bg-[var(--primary-soft)]',
          'hover:-translate-y-px active:translate-y-0',
        ].join(' '),
        destructive: [
          'border-[var(--destructive)] bg-[var(--danger-soft)] text-[var(--destructive)]',
          'hover:bg-[var(--destructive)] hover:text-[var(--destructive-foreground)]',
          'hover:shadow-[0_0_20px_rgba(255,59,92,.4)]',
        ].join(' '),
        accent: [
          'border-[var(--cyan)] bg-[var(--cyan-soft)] text-[var(--cyan)]',
          'hover:bg-[var(--cyan)] hover:text-[var(--accent-foreground)]',
          'hover:shadow-[0_0_20px_var(--cyan-glow)] hover:-translate-y-px',
        ].join(' '),
      },
      size: {
        sm:   'min-h-[28px] px-2.5 text-[11px]',
        md:   'min-h-[38px] px-4 text-[12px]',
        lg:   'min-h-[48px] px-6 text-[13px]',
        icon: 'h-[38px] w-[38px] p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Spinner = () => (
  <span
    aria-hidden
    className={cn(
      'inline-block size-[13px] border-2 border-current border-t-transparent',
      'animate-[carmine-spin_750ms_linear_infinite]',
      'motion-reduce:animate-none',
    )}
  />
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';
    const isDisabled = disabled || loading;

    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size }), className)}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        type={(props as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </Comp>
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
