'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CommandPanel } from './command-panel';
import { cn } from '@/lib/utils';

export interface ContactConsoleProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'title'> {
  kicker?: string;
  title?: React.ReactNode;
  description?: string;
  emailPlaceholder?: string;
  briefPlaceholder?: string;
  status?: 'idle' | 'sending' | 'sent' | 'error';
  onSubmit?: (payload: { email: string; brief: string }) => void;
  submitLabel?: string;
}

/**
 * ContactConsole.
 *
 * Pairs a CommandPanel transcript with a sharp form. The form sits beneath
 * the terminal panel as if it were the next command — keeps the system
 * feel consistent with the rest of the page.
 */
export function ContactConsole({
  kicker = 'Contact',
  title = 'Open a brief.',
  description = 'Send a short note. Reply within one business day.',
  emailPlaceholder = 'you@domain.com',
  briefPlaceholder = 'Project, scope, deadline…',
  status = 'idle',
  onSubmit,
  submitLabel = 'Transmit brief',
  className,
  ...props
}: ContactConsoleProps) {
  const formRef = React.useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!onSubmit) return;
    const data = new FormData(e.currentTarget);
    onSubmit({
      email: String(data.get('email') ?? ''),
      brief: String(data.get('brief') ?? ''),
    });
  }

  const statusBadge: React.ReactNode = (() => {
    switch (status) {
      case 'sending': return <Badge variant="primary">Transmitting…</Badge>;
      case 'sent':    return <Badge variant="success">✓ Received</Badge>;
      case 'error':   return <Badge variant="destructive">Retry</Badge>;
      default:        return <Badge>Standby</Badge>;
    }
  })();

  return (
    <section
      className={cn(
        'py-16 border-t border-[var(--border)] grid gap-6',
        'lg:grid-cols-2 lg:items-start',
        className,
      )}
    >
      <div>
        <div className="inline-flex items-center gap-2 mb-3 font-mono font-bold uppercase tracking-[0.07em] text-[11px] text-[var(--primary)]">
          <span className="block w-[18px] h-[2px] bg-[var(--primary)]" aria-hidden />
          {kicker}
        </div>
        <h2 className="mb-3">{title}</h2>
        <p className="text-[14px] leading-[1.6] max-w-md">{description}</p>

        <CommandPanel
          className="mt-6"
          label="carmine/contact.session"
          chip={statusBadge}
          lines={[
            { prompt: '$', text: 'open --channel=brief' },
            { text: '▸ Awaiting input...', status: 'muted', indent: true },
            { text: '✓ Encryption: TLS 1.3', status: 'ok', indent: true },
          ]}
        />
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className={cn(
          'border border-[var(--border)] bg-[var(--card)] p-6 grid gap-3.5',
        )}
        {...props}
      >
        <div className="grid gap-1.5">
          <label
            htmlFor="contact-email"
            className="font-mono font-bold uppercase tracking-[0.06em] text-[11px] text-[var(--text-soft,_var(--muted-foreground))]"
          >
            Email
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={emailPlaceholder}
          />
        </div>

        <div className="grid gap-1.5">
          <label
            htmlFor="contact-brief"
            className="font-mono font-bold uppercase tracking-[0.06em] text-[11px] text-[var(--text-soft,_var(--muted-foreground))]"
          >
            Brief
          </label>
          <textarea
            id="contact-brief"
            name="brief"
            required
            rows={5}
            placeholder={briefPlaceholder}
            className={cn(
              'w-full px-3 py-2.5 min-h-[120px] resize-y',
              'border border-[var(--input)] bg-[var(--card)] text-[var(--foreground)]',
              'font-mono text-[13px] leading-[1.55]',
              'placeholder:text-[var(--subtle,_var(--muted-foreground))]',
              'transition-[border-color,box-shadow] duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
              'focus:outline-none focus:border-[var(--ring)] focus:[box-shadow:inset_3px_0_0_var(--ring)]',
              'motion-reduce:transition-none',
            )}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mt-1">
          <Button type="submit" loading={status === 'sending'}>
            {submitLabel}
          </Button>
          <Button type="reset" variant="ghost" disabled={status === 'sending'}>
            Clear
          </Button>
        </div>
      </form>
    </section>
  );
}
