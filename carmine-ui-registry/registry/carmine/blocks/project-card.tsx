'use client';

import * as React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  status?: { label: string; tone?: BadgeProps['variant'] };
  kind?: string;
  description?: string;
  metrics?: { label: string; value: string }[];
  tags?: string[];
  cta?: {
    label: string;
    onAction?: () => void;
    href?: string;
  };
}

/**
 * ProjectCard.
 *
 * Reusable work-card surface used in case-study grids.
 * Lined card + status badge + small metric strip + footer CTA.
 */
export function ProjectCard({
  title,
  status,
  kind,
  description,
  metrics,
  tags,
  cta,
  className,
  ...props
}: ProjectCardProps) {
  return (
    <Card className={cn('gap-4', className)} {...props}>
      <CardHeader>
        <div className="flex flex-col gap-1.5">
          {kind ? (
            <span className="font-mono font-bold uppercase tracking-[0.07em] text-[10px] text-[var(--muted-foreground)]">
              {kind}
            </span>
          ) : null}
          <CardTitle>{title}</CardTitle>
        </div>
        {status ? <Badge variant={status.tone ?? 'primary'}>{status.label}</Badge> : null}
      </CardHeader>

      {description ? (
        <p className="text-[14px] leading-[1.6] text-[var(--text-soft,_var(--muted-foreground))]">
          {description}
        </p>
      ) : null}

      {metrics && metrics.length > 0 ? (
        <CardContent>
          <div className="grid grid-cols-3 border border-[var(--border)]">
            {metrics.map((m, i) => (
              <div
                key={i}
                className={cn(
                  'p-2.5',
                  i < metrics.length - 1 && 'border-r border-[var(--border)]',
                )}
              >
                <strong className="block font-display font-bold text-[18px] leading-none text-[var(--foreground)] mb-1">
                  {m.value}
                </strong>
                <span className="font-mono font-semibold uppercase tracking-[0.06em] text-[10px] text-[var(--muted-foreground)]">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      ) : null}

      {tags && tags.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      ) : null}

      {cta ? (
        <CardFooter>
          {cta.href ? (
            <Button asChild variant="outline" size="sm">
              <a href={cta.href}>{cta.label}</a>
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={cta.onAction}>
              {cta.label}
            </Button>
          )}
        </CardFooter>
      ) : null}
    </Card>
  );
}
