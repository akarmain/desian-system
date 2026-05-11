import React from "react";

type TerminalCardProps = {
  title?: string;
  lines: string[];
};

export function TerminalCard({ title = "Terminal", lines }: TerminalCardProps) {
  return (
    <div
      style={{
        borderRadius: "var(--ds-radius-lg)",
        border: "1px solid var(--ds-color-border-subtle)",
        background: "var(--ds-color-bg-surface)",
        boxShadow: "var(--ds-shadow-sm)",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          padding: "var(--ds-space-3) var(--ds-space-4)",
          borderBottom: "1px solid var(--ds-color-border-subtle)",
          fontWeight: 600
        }}
      >
        {title}
      </div>
      <pre
        style={{
          margin: 0,
          padding: "var(--ds-space-4)",
          fontFamily: "var(--ds-font-mono)",
          fontSize: 14,
          lineHeight: 1.5,
          color: "var(--ds-color-text-secondary)",
          background: "var(--ds-color-bg-elevated)"
        }}
      >
        {lines.map((l, i) => (i === 0 ? l : `\n${l}`))}
      </pre>
    </div>
  );
}

