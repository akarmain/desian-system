# Changelog

All notable changes to the Akarmain Design System will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Vue 3 / Nuxt component library (copy-friendly registry)
  - UI primitives: Button, Badge, Card, Input, Tabs, Dialog, DropdownMenu, Tooltip
  - Blocks: CommandPanel, SkillsGrid, HeroTerminal, ProjectCard, ContactConsole, FullLandingPage
  - Composables: useCarmineTheme (SSR-safe theme switching)
  - Full ARIA/accessibility support via Reka UI (Vue equivalent of Radix)
- Expanded design tokens
  - Typography: Space Grotesk, Inter, JetBrains Mono, VT323 font families
  - Colors: Dark-first palette with light mode alternative
  - Zero-radius policy enforced (0px by default, 9999px for pills)
- Comprehensive documentation
  - Component specifications with React + Vue examples
  - Pattern guides: Landing Page, Portfolio, Pricing, Project Showcase, Terminal Block
  - AI agent prompts: Build Page, Create Component, Refactor to Style, Review UI
  - Production guides for React + Vue integration
- GitHub repository readiness
  - .gitignore
  - CHANGELOG.md
  - Detailed README with quick start

### Changed
- Reorganized token system for consistency
  - Unified CSS variable namespace `--ds-*` across all tokens
  - Synchronized dark/light theme definitions
  - Enhanced semantic token aliases (shadcn-compatible)
- Updated component documentation with full prop tables and examples
- Improved DESIGN.md and TOKENS.md with tables and production guidance

### Fixed
- Color token inconsistencies between JSON and CSS
- Border radius values in line with zero-radius policy
- Motion timing aligned with carmine-ui-registry standards
- Vue package dependency corrected to `reka-ui`
- Vue package entrypoint added for one-line imports

## [1.0.0] - Initial Release (React)

### Added
- React shadcn-compatible registry (carmine-ui-registry)
  - 8 UI primitives: Button, Badge, Card, Input, Tabs, Dialog, DropdownMenu, Tooltip
  - 6 blocks: HeroTerminal, ProjectCard, CommandPanel, SkillsGrid, ContactConsole, FullLandingPage
  - Complete CSS system: tokens.css, animations.css, globals.css
  - Dark and light theme support
- Design token system
  - Color tokens (brand + semantic)
  - Typography scale
  - Spacing scale
  - Shadow system
  - Motion system
  - Z-index scale
- Documentation foundation
  - BRAND.md: Visual language and brand guidelines
  - DESIGN.md: Architecture and component patterns
  - TOKENS.md: Token reference
  - AGENTS.md: AI agent guidelines
- Examples
  - HTML demo (index.html)
  - React component examples

---

## Versioning

- **MAJOR**: Breaking changes (component API changes, significant visual redesign)
- **MINOR**: New components, new variants, non-breaking additions
- **PATCH**: Bug fixes, documentation, accessibility improvements

## Future Roadmap

### Phase 2: Component Completeness (Q2 2026)
- [ ] Select & Textarea components (both React + Vue)
- [ ] Toast/Notification system
- [ ] Form composition helpers
- [ ] Data Table component

### Phase 3: Tooling (Q3 2026)
- [ ] Storybook documentation site
- [ ] Design token generator (Figma → CSS)
- [ ] Theme customizer tool
- [ ] Component audit/testing suite
- [ ] GitHub Pages deployment

### Phase 4: Community (Q4 2026)
- [ ] NPM package publication
- [ ] Community contribution workflow
- [ ] Plugin ecosystem
- [ ] Use case templates (SaaS, Agency, Portfolio)
- [ ] Internationalization (i18n) support

---

## Acknowledgments

- Built with [Radix UI](https://www.radix-ui.com/) (React)
- Built with [Reka UI](https://www.reka-ui.com/) (Vue)
- Design patterns inspired by shadcn/ui
- Motion system inspired by carmine aesthetic
