'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

/**
 * HeroTerminal.
 *
 * Two-column hero: kicker + display headline + lead + actions on the left,
 * sharp terminal panel + metric strip on the right.
 *
 * Pattern verbatim from index.html `<section class="hero">`.
 */
export interface HeroTerminalLine {
  prompt?: string;
  text?: string;
  status?: 'ok' | 'info' | 'err' | 'muted';
  indent?: boolean;
}

export interface HeroTerminalMetric {
  value: string;
  label: string;
}

export interface HeroTerminalProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  kicker?: string;
  title: React.ReactNode;
  lead?: string;
  actions?: React.ReactNode;
  terminalLabel?: string;
  terminalChip?: string;
  lines?: HeroTerminalLine[];
  metrics?: HeroTerminalMetric[];
}

const statusClass: Record<NonNullable<HeroTerminalLine['status']>, string> = {
  ok:    'text-[var(--green)]',
  info:  'text-[var(--cyan)]',
  err:   'text-[var(--destructive)]',
  muted: 'text-[var(--muted-foreground)]',
};

export function HeroTerminal({
  kicker = 'Carmine UI System',
  title,
  lead,
  actions,
  terminalLabel = 'carmine/system.run',
  terminalChip = 'v1.0',
  lines,
  metrics,
  className,
  ...props
}: HeroTerminalProps) {
  const defaultLines: HeroTerminalLine[] = [
    { prompt: '$', text: 'init carmine --mode=dark' },
    { text: '▸ Loading semantic tokens...', status: 'muted', indent: true },
    { text: '✓ Colors: 14 semantic + chart tokens', status: 'ok', indent: true },
    { text: '✓ Type: Grotesk / Mono / Pixel (VT323)', status: 'ok', indent: true },
    { text: '✓ Components: 40+ states', status: 'ok', indent: true },
    { prompt: '$', text: 'apply --fx=glitch,noise,scanlines' },
    { text: '✓ Zero radius policy: enforced', status: 'ok', indent: true },
    { text: '✓ Glitch on hover: active', status: 'ok', indent: true },
  ];
  const defaultMetrics: HeroTerminalMetric[] = [
    { value: '0px', label: 'radius' },
    { value: '9/10', label: 'freedom' },
    { value: '40+', label: 'states' },
  ];

  const renderLines = lines ?? defaultLines;
  const renderMetrics = metrics ?? defaultMetrics;

  const defaultActions = (
    <>
      <Button size="lg">→ Components</Button>
      <Button size="lg" variant="outline">View tokens</Button>
      <Button size="lg" variant="terminal">[ TERMINAL ]</Button>
    </>
  );

  return (
    <section
      className={cn(
        'grid gap-10 py-20 items-start',
        'lg:grid-cols-[1.1fr_.9fr]',
        className,
      )}
      {...props}
    >
      {/* LEFT — copy */}
      <div>
        <div className="inline-flex items-center gap-2 mb-3 font-mono font-bold uppercase tracking-[0.07em] text-[11px] text-[var(--primary)]">
          <span className="block w-[18px] h-[2px] bg-[var(--primary)]" aria-hidden />
          {kicker}
        </div>

        <h1
          className={cn(
            'font-display font-bold leading-[1.05] text-[var(--foreground)]',
            'text-[clamp(40px,5.5vw,86px)]',
            'animate-[carmine-glitch-shadow_7s_ease_infinite_2s]',
            'hover:animate-[carmine-glitch-h1_900ms_ease-in-out_infinite] hover:cursor-default',
            'motion-reduce:animate-none',
          )}
        >
          {title}
        </h1>

        {lead ? (
          <p className="text-[17px] leading-[1.65] text-[var(--text-soft,_var(--muted-foreground))] max-w-[640px] mt-4">
            {lead}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2.5 mt-7">
          {actions ?? defaultActions}
        </div>
      </div>

      {/* RIGHT — terminal panel */}
      <aside
        aria-label="Terminal preview"
        className={cn(
          'relative overflow-hidden',
          'border border-[var(--border)] bg-[var(--card)]',
          // Diagonal hatching texture
          "before:content-[''] before:absolute before:inset-0 before:pointer-events-none",
          'before:[background-image:repeating-linear-gradient(45deg,rgba(124,92,255,.025)_0,rgba(124,92,255,.025)_1px,transparent_1px,transparent_9px),repeating-linear-gradient(-45deg,rgba(0,229,255,.018)_0,rgba(0,229,255,.018)_1px,transparent_1px,transparent_9px)]',
        )}
      >
        {/* Terminal head */}
        <div className="relative flex items-center justify-between px-3.5 py-2 border-b border-[var(--border)] bg-[var(--secondary)]">
          <div className="flex gap-1.5 items-center" aria-hidden>
            <i className="block w-2.5 h-2.5 bg-[#ff5f57]" />
            <i className="block w-2.5 h-2.5 bg-[#febc2e]" />
            <i className="block w-2.5 h-2.5 bg-[#28c840]" />
          </div>
          <span className="font-mono font-semibold uppercase tracking-[0.06em] text-[11px] text-[var(--muted-foreground)]">
            {terminalLabel}
          </span>
          <Badge variant="primary">{terminalChip}</Badge>
        </div>

        {/* Terminal body */}
        <div
          className={cn(
            'relative px-4 py-3.5 bg-[var(--term-bg)]',
            'font-mono text-[13px] leading-[1.85] text-[var(--term-text)]',
            // CRT scan lines
            "after:content-[''] after:absolute after:inset-0 after:pointer-events-none",
            'after:bg-[repeating-linear-gradient(0deg,rgba(0,255,136,.012)_0,rgba(0,255,136,.012)_1px,transparent_1px,transparent_3px)]',
          )}
        >
          {renderLines.map((line, i) => (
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
          <div className="flex gap-2.5 relative">
            <span className="text-[var(--green)] shrink-0">$</span>
            <span
              aria-hidden
              className="inline-block w-[7px] h-[14px] bg-[var(--green)] align-bottom animate-[carmine-blink_900ms_step-end_infinite] motion-reduce:animate-none"
            />
          </div>
        </div>

        {/* Metric strip */}
        <div className="relative grid grid-cols-3 border-t border-[var(--border)]">
          {renderMetrics.map((m, i) => (
            <div
              key={i}
              className={cn(
                'p-3.5',
                i < renderMetrics.length - 1 && 'border-r border-[var(--border)]',
              )}
            >
              <strong className="block font-display font-bold text-[26px] leading-none text-[var(--foreground)] mb-1">
                {m.value}
              </strong>
              <span className="font-mono font-semibold uppercase tracking-[0.07em] text-[10px] text-[var(--muted-foreground)]">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
