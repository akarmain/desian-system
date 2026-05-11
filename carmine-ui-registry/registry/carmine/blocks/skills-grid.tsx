'use client';

import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface SkillEntry {
  name: string;
  level?: string;
  meta?: string;
  icon?: React.ReactNode;
  tone?: 'default' | 'primary' | 'accent';
}

export interface SkillsGridProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  kicker?: string;
  title?: React.ReactNode;
  description?: string;
  items: SkillEntry[];
  columns?: 2 | 3 | 4;
}

const toneClass: Record<NonNullable<SkillEntry['tone']>, string> = {
  default: 'text-[var(--foreground)]',
  primary: 'text-[var(--primary)]',
  accent:  'text-[var(--cyan)]',
};

/**
 * SkillsGrid.
 *
 * Lined grid of cells — each cell is a tiny technical card with name +
 * optional level chip + meta line. Geometry-first: bordered square cells
 * sharing a single outer frame, no per-cell shadows.
 */
export function SkillsGrid({
  kicker,
  title,
  description,
  items,
  columns = 4,
  className,
  ...props
}: SkillsGridProps) {
  const cols =
    columns === 2 ? 'sm:grid-cols-2'
    : columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3'
    : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      className={cn('py-16 border-t border-[var(--border)]', className)}
      {...props}
    >
      {(kicker || title || description) && (
        <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-end mb-10">
          <div>
            {kicker ? (
              <div className="inline-flex items-center gap-2 mb-3 font-mono font-bold uppercase tracking-[0.07em] text-[11px] text-[var(--primary)]">
                <span className="block w-[18px] h-[2px] bg-[var(--primary)]" aria-hidden />
                {kicker}
              </div>
            ) : null}
            {title ? <h2>{title}</h2> : null}
          </div>
          {description ? (
            <p className="text-[14px] leading-[1.6] max-w-md">{description}</p>
          ) : null}
        </div>
      )}

      <div className={cn('grid border border-[var(--border)]', 'grid-cols-1', cols)}>
        {items.map((s, i) => {
          const isEdgeRight = (i + 1) % columns === 0;
          const isLastRow = i >= items.length - (items.length % columns || columns);
          return (
            <article
              key={s.name + i}
              className={cn(
                'relative p-4 transition-colors duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
                'hover:bg-[var(--primary-soft)]',
                'motion-reduce:transition-none',
                !isEdgeRight && 'sm:border-r sm:border-[var(--border)]',
                !isLastRow && 'border-b border-[var(--border)]',
              )}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2.5">
                  {s.icon ? (
                    <span className={cn('inline-flex items-center justify-center', toneClass[s.tone ?? 'default'])} aria-hidden>
                      {s.icon}
                    </span>
                  ) : null}
                  <h4 className={cn('font-display font-bold text-[15px]', toneClass[s.tone ?? 'default'])}>
                    {s.name}
                  </h4>
                </div>
                {s.level ? <Badge>{s.level}</Badge> : null}
              </div>
              {s.meta ? (
                <p className="font-mono text-[12px] text-[var(--muted-foreground)] leading-[1.55]">
                  {s.meta}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
