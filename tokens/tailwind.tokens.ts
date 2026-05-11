// Tailwind bridge for Akarmain Design System tokens.
// Source of truth: tokens/index.css (--ds-* namespace)
// Import tokens/index.css before using this config.

export const dsTokens = {
  colors: {
    // Brand surfaces
    background: "var(--ds-background)",
    foreground: "var(--ds-foreground)",
    card: {
      DEFAULT: "var(--ds-card)",
      foreground: "var(--ds-card-foreground)",
    },
    popover: {
      DEFAULT: "var(--ds-popover)",
      foreground: "var(--ds-popover-foreground)",
    },
    // Brand accent colors
    primary: {
      DEFAULT: "var(--ds-primary)",
      2: "var(--ds-primary-2)",
      3: "var(--ds-primary-3)",
      foreground: "var(--ds-primary-foreground)",
    },
    secondary: {
      DEFAULT: "var(--ds-secondary)",
      foreground: "var(--ds-secondary-foreground)",
    },
    muted: {
      DEFAULT: "var(--ds-muted-bg)",
      foreground: "var(--ds-muted-foreground)",
    },
    accent: {
      DEFAULT: "var(--ds-accent)",
      foreground: "var(--ds-accent-foreground)",
    },
    destructive: {
      DEFAULT: "var(--ds-destructive)",
      foreground: "var(--ds-destructive-foreground)",
    },
    // Brand named colors (raw)
    cyan: "var(--ds-cyan)",
    green: "var(--ds-green)",
    amber: "var(--ds-amber)",
    danger: "var(--ds-danger)",
    // Borders & inputs
    border: "var(--ds-border)",
    input: "var(--ds-input)",
    ring: "var(--ds-ring)",
    // Surfaces (explicit)
    surface: "var(--ds-surface)",
    "surface-2": "var(--ds-surface-2)",
    "surface-3": "var(--ds-surface-3)",
    // Text
    "text-soft": "var(--ds-text-soft)",
    muted2: "var(--ds-muted)",
    subtle: "var(--ds-subtle)",
  },
  borderRadius: {
    none: "0px",
    DEFAULT: "0px",
    full: "9999px",
  },
  boxShadow: {
    glow: "var(--ds-shadow-glow)",
    "glow-sm": "var(--ds-shadow-glow-sm)",
    modal: "var(--ds-shadow-modal)",
    overlay: "var(--ds-shadow-overlay)",
    toast: "var(--ds-shadow-toast)",
  },
  spacing: {
    1: "var(--ds-space-1)",
    2: "var(--ds-space-2)",
    3: "var(--ds-space-3)",
    4: "var(--ds-space-4)",
    5: "var(--ds-space-5)",
    6: "var(--ds-space-6)",
    8: "var(--ds-space-8)",
    10: "var(--ds-space-10)",
    12: "var(--ds-space-12)",
    16: "var(--ds-space-16)",
    20: "var(--ds-space-20)",
  },
  transitionDuration: {
    fast: "var(--ds-motion-fast)",
    normal: "var(--ds-motion-normal)",
    slow: "var(--ds-motion-slow)",
  },
  transitionTimingFunction: {
    carmine: "var(--ds-ease-carmine)",
  },
  fontFamily: {
    display: "var(--ds-font-display)",
    sans: "var(--ds-font-body)",
    mono: "var(--ds-font-mono)",
    pixel: "var(--ds-font-pixel)",
  },
  zIndex: {
    topbar: "var(--ds-z-topbar)",
    overlay: "var(--ds-z-overlay)",
    command: "var(--ds-z-command)",
    toast: "var(--ds-z-toast)",
  },
} as const

export type DsTokens = typeof dsTokens

// Helper: plug into `theme.extend` in tailwind.config.ts
export function dsTailwindExtend() {
  return {
    colors: dsTokens.colors,
    borderRadius: dsTokens.borderRadius,
    boxShadow: dsTokens.boxShadow,
    transitionDuration: dsTokens.transitionDuration,
    transitionTimingFunction: dsTokens.transitionTimingFunction,
    fontFamily: dsTokens.fontFamily,
  }
}

