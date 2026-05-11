'use client';

import * as React from 'react';
import { HeroTerminal } from './hero-terminal';
import { ProjectCard } from './project-card';
import { CommandPanel } from './command-panel';
import { SkillsGrid } from './skills-grid';
import { ContactConsole } from './contact-console';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * FullLandingPage.
 *
 * A complete landing assembled only from local Carmine components and
 * blocks. Demonstrates the canonical layout: bordered page rails, sticky
 * topbar, hero with terminal, sectioned cards, and contact console.
 */
export interface FullLandingPageProps {
  brand?: {
    title?: string;
    sub?: string;
    logo?: React.ReactNode;
  };
  nav?: { label: string; href: string }[];
  onContactSubmit?: (payload: { email: string; brief: string }) => void;
}

export function FullLandingPage({
  brand = { title: 'Carmine', sub: 'v1 / sharp UI kit' },
  nav = [
    { label: 'Foundation', href: '#foundation' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ],
  onContactSubmit,
}: FullLandingPageProps) {
  return (
    <div
      className={cn(
        'relative z-[2] mx-auto pb-20',
        'w-[min(1480px,calc(100%-120px))]',
        'border-l border-r border-[var(--border)]',
        'px-10',
      )}
    >
      {/* TOPBAR */}
      <header
        className={cn(
          'sticky top-0 z-[var(--z-topbar)] grid items-center gap-4',
          'grid-cols-[auto_1fr_auto] py-2.5',
          'bg-[color-mix(in_srgb,var(--background)_88%,transparent)]',
          'backdrop-blur-xl border-b border-[var(--border)]',
        )}
      >
        <a href="#top" className="flex items-center gap-3">
          {brand.logo ?? (
            <span
              aria-hidden
              className="block w-[34px] h-[34px] bg-[var(--primary)] shadow-[0_0_8px_var(--primary-glow)]"
            />
          )}
          <span className="flex flex-col gap-0.5">
            <span className="font-display font-bold text-[15px] leading-none text-[var(--foreground)]">
              {brand.title}
            </span>
            <span className="font-mono font-semibold uppercase tracking-[0.06em] text-[10px] leading-none text-[var(--muted-foreground)]">
              {brand.sub}
            </span>
          </span>
        </a>

        <nav className="flex justify-center gap-0.5" aria-label="Sections">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={cn(
                'inline-flex items-center min-h-[34px] px-3',
                'border border-transparent bg-transparent text-[var(--muted-foreground)]',
                'font-mono font-bold uppercase tracking-[0.05em] text-[11px] leading-none',
                'transition-all duration-[180ms] ease-[cubic-bezier(.2,.8,.2,1)]',
                'hover:border-[var(--border-hi)] hover:text-[var(--foreground)] hover:bg-[var(--card)]',
                'motion-reduce:transition-none',
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="ghost" leftIcon={<span aria-hidden>⌘K</span>}>
            Search
          </Button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <HeroTerminal
          kicker="Carmine UI System"
          title={<>Sharp.<br />Fast.<br />Technical.</>}
          lead="Dark-first, zero-radius UI kit for premium digital products. Glitch effects, pixel accents, CRT textures, terminal aesthetic."
        />

        {/* WORK */}
        <section id="work" className="py-16 border-t border-[var(--border)]">
          <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-end mb-10">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 font-mono font-bold uppercase tracking-[0.07em] text-[11px] text-[var(--primary)]">
                <span className="block w-[18px] h-[2px] bg-[var(--primary)]" aria-hidden />
                Work
              </div>
              <h2>Selected systems.</h2>
            </div>
            <p className="text-[14px] leading-[1.6] max-w-md">
              Live products. Each one shipped end-to-end: design, build, deploy.
            </p>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            <ProjectCard
              kind="SaaS"
              title="Creator CRM"
              status={{ label: 'Live', tone: 'success' }}
              description="Pipeline for solo creators. Auth, billing, dashboards, automations."
              metrics={[
                { value: '21d', label: 'shipped' },
                { value: '4', label: 'roles' },
                { value: '99.9', label: 'uptime' },
              ]}
              tags={['Next.js', 'Postgres', 'Stripe']}
              cta={{ label: 'View case', href: '#' }}
            />
            <ProjectCard
              kind="Landing"
              title="AI School"
              status={{ label: 'Build', tone: 'primary' }}
              description="Course platform with cohort scheduling and live deploy logs."
              metrics={[
                { value: '7d', label: 'mvp' },
                { value: '12', label: 'screens' },
                { value: '95', label: 'lighthouse' },
              ]}
              tags={['Astro', 'Edge', 'tRPC']}
              cta={{ label: 'View case', href: '#' }}
            />
            <ProjectCard
              kind="Automation"
              title="Crypto Parser"
              status={{ label: 'Review', tone: 'warning' }}
              description="Realtime market scanner with anomaly alerts and webhook fan-out."
              metrics={[
                { value: '14d', label: 'shipped' },
                { value: '8', label: 'feeds' },
                { value: '42ms', label: 'p95' },
              ]}
              tags={['Rust', 'NATS', 'Grafana']}
              cta={{ label: 'View case', href: '#' }}
            />
          </div>
        </section>

        {/* STACK / TERMINAL */}
        <section id="stack" className="py-16 border-t border-[var(--border)]">
          <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-end mb-10">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 font-mono font-bold uppercase tracking-[0.07em] text-[11px] text-[var(--primary)]">
                <span className="block w-[18px] h-[2px] bg-[var(--primary)]" aria-hidden />
                Stack
              </div>
              <h2>Build pipeline.</h2>
            </div>
            <Badge variant="primary">Pipeline v3</Badge>
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            <CommandPanel
              label="carmine/deploy.log"
              lines={[
                { prompt: '$', text: 'git push origin main' },
                { text: 'Enumerating objects: 12, done.', status: 'muted', indent: true },
                { text: 'remote: Resolving deltas 100%...', status: 'info', indent: true },
                { prompt: '$', text: 'vercel --prod' },
                { text: '▸ Inspecting code... done', status: 'info', indent: true },
                { text: '▸ Building... 4.2s', status: 'info', indent: true },
                { text: '✓ Deployed → carmine.live', status: 'ok', indent: true },
                { text: '✓ Live in 3.8s. Zero downtime.', status: 'ok', indent: true },
              ]}
            />
            <CommandPanel
              label="carmine/build.flow"
              lines={[
                { prompt: '$', text: 'plan --brief="landing"' },
                { text: '✓ Wireframe + tokens', status: 'ok', indent: true },
                { prompt: '$', text: 'design --mode=dark' },
                { text: '✓ Layouts compiled', status: 'ok', indent: true },
                { prompt: '$', text: 'build --ship' },
                { text: '✓ 7 days, not 7 weeks', status: 'ok', indent: true },
              ]}
            />
          </div>
        </section>

        {/* SKILLS */}
        <SkillsGrid
          kicker="Foundation"
          title="What's inside."
          description="Tokens, components, blocks. All token-driven. All sharp."
          columns={4}
          items={[
            { name: 'Tokens',     level: '14', meta: 'Brand + semantic layers',     tone: 'primary' },
            { name: 'Type',       level: '4',  meta: 'Grotesk · Inter · Mono · VT', tone: 'primary' },
            { name: 'Components', level: '40+',meta: 'Radix-backed primitives',    tone: 'primary' },
            { name: 'Themes',     level: '2',  meta: 'Dark-first / Light',          tone: 'primary' },
            { name: 'Motion',     level: '180ms', meta: 'Functional, never floaty', tone: 'accent' },
            { name: 'Glitch FX',  level: 'hover',  meta: 'Chromatic on intent',     tone: 'accent' },
            { name: 'Grain',      level: 'SVG',    meta: 'Noise + scan lines',      tone: 'accent' },
            { name: 'A11y',       level: 'AA',     meta: 'Focus rings + reduced-motion', tone: 'accent' },
          ]}
        />

        {/* CONTACT */}
        <ContactConsole id="contact" onSubmit={onContactSubmit} />
      </main>

      <footer className="pt-10 mt-10 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
          © Carmine — sharp UI system
        </span>
        <Badge variant="muted">v1.0</Badge>
      </footer>
    </div>
  );
}
