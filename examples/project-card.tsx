import React from "react";

type ProjectCardProps = {
  title: string;
  description: string;
  tags?: string[];
  href?: string;
};

export function ProjectCard({ title, description, tags = [], href }: ProjectCardProps) {
  const Wrapper: React.ElementType = href ? "a" : "div";
  return (
    <Wrapper
      href={href}
      style={{
        display: "block",
        textDecoration: "none",
        color: "var(--ds-color-text-primary)",
        background: "var(--ds-color-bg-surface)",
        border: "1px solid var(--ds-color-border-subtle)",
        borderRadius: "var(--ds-radius-lg)",
        padding: "var(--ds-space-4)",
        boxShadow: "var(--ds-shadow-sm)"
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: "var(--ds-space-2)" }}>{title}</div>
      <div style={{ color: "var(--ds-color-text-secondary)", lineHeight: 1.5, marginBottom: "var(--ds-space-3)" }}>
        {description}
      </div>
      {tags.length > 0 ? (
        <div style={{ display: "flex", gap: "var(--ds-space-2)", flexWrap: "wrap" }}>
          {tags.slice(0, 5).map((t) => (
            <span
              key={t}
              style={{
                fontSize: 12,
                padding: "2px 8px",
                borderRadius: "var(--ds-radius-full)",
                border: "1px solid var(--ds-color-border-default)",
                color: "var(--ds-color-text-secondary)",
                background: "var(--ds-color-bg-elevated)"
              }}
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </Wrapper>
  );
}

