'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * CommandPanel.
 *
 * Terminal-style panel with macOS-style square dots, label, optional chip,
 * and a CRT scan-line overlay. Children render inside the term-body.
 *
 * Pattern from index.html `.term-wrap`.
 */
export interface CommandPanelLine {
  prompt?: string;
  text?: React.ReactNode;
  status?: 'ok' | 'info' | 'err' | 'muted';
  indent?: boolean;
}

export interface CommandPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  chip?: React.ReactNode;
  lines?: CommandPanelLine[];
  cursor?: boolean;
  showDots?: boolean;
}

const statusClass: Record<NonNullable<CommandPanelLine['status']>, string> = {
  ok:    'text-[var(--green)]',
  info:  'text-[var(--cyan)]',
  err:   'text-[var(--destructive)]',
  muted: 'text-[var(--muted-foreground)]',
};

export function CommandPanel({
  label,
  chip,
  lines = [],
  cursor = true,
  showDots = true,
  className,
  children,
  ...props
}: CommandPanelProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden border border-[var(--border)]',
        // CRT scan lines
        "after:content-[''] after:absolute after:inset-0 after:pointer-events-none",
        'after:bg-[repeating-linear-gradient(0deg,rgba(0,255,136,.012)_0,rgba(0,255,136,.012)_1px,transparent_1px,transparent_3px)]',
        className,
      )}
      {...props}
    >
      {(showDots || label || chip) && (
        <div className="relative flex items-center justify-between px-3.5 py-2 border-b border-[var(--border)] bg-[var(--secondary)]">
          {showDots ? (
            <div className="flex gap-1.5 items-center" aria-hidden>
              <i className="block w-2.5 h-2.5 bg-[#ff5f57]" />
              <i className="block w-2.5 h-2.5 bg-[#febc2e]" />
              <i className="block w-2.5 h-2.5 bg-[#28c840]" />
            </div>
          ) : <span aria-hidden />}
          {label ? (
            <span className="font-mono font-semibold uppercase tracking-[0.06em] text-[11px] text-[var(--muted-foreground)]">
              {label}
            </span>
          ) : <span aria-hidden />}
          {chip ?? <span aria-hidden />}
        </div>
      )}

      <div
        className={cn(
          'relative px-4 py-3.5 bg-[var(--term-bg)]',
          'font-mono text-[13px] leading-[1.85] text-[var(--term-text)]',
        )}
      >
        {lines.map((line, i) => (
          <div key={i} className="flex gap-2.5 relative">
            {line.prompt ? (
              <span className="text-[var(--green)] shrink-0">{line.prompt}</span>
            ) : line.indent ? (
              <span aria-hidden className="inline-block w-[2ch] shrink-0" />
            ) : null}
            <span className={line.status ? statusClass[line.status] : undefined}>
              {line.text}
            </span>
          </div>
        ))}

        {children}

        {cursor ? (
          <div className="flex gap-2.5 relative">
            <span className="text-[var(--green)] shrink-0">$</span>
            <span
              aria-hidden
              className="inline-block w-[7px] h-[14px] bg-[var(--green)] align-bottom animate-[carmine-blink_900ms_step-end_infinite] motion-reduce:animate-none"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
