// UI Component Types
// No domain-specific types here (e.g., no GameState, UpgradeTone)
// This keeps UI layer separate from application logic

export type ButtonVariant = 'default' | 'terminal' | 'ghost' | 'outline' | 'destructive' | 'accent' | 'glitch'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'
export type ButtonType = 'button' | 'submit' | 'reset'

export type BadgeVariant = 'default' | 'accent' | 'muted' | 'terminal' | 'primary' | 'success' | 'warning' | 'destructive'

export type CardVariant = 'default' | 'glass' | 'terminal' | 'elevated'

export type InputVariant = 'default' | 'command' | 'search'

export type DialogState = 'open' | 'closed'

export type TabsValue = string | number

export type TooltipSide = 'top' | 'right' | 'bottom' | 'left'

export type SkillGridColumn = 2 | 3 | 4
export type SkillTone = 'default' | 'primary' | 'accent'

export interface SkillEntry {
  name: string
  level?: string
  meta?: string
  icon?: any // Vue component or JSX element
  tone?: SkillTone
}

export interface CommandPanelLine {
  prompt?: string
  text: string | any // Could be Vue component for interactive content
  status?: 'ok' | 'info' | 'err' | 'muted'
  indent?: boolean
}

export interface HeroTerminalLine extends CommandPanelLine {}

export interface HeroTerminalMetric {
  label: string
  value: string
}

export interface DropdownMenuItemData {
  value: string
  label: string
  icon?: any
  shortcut?: string
  divider?: boolean
}

export interface ProjectCardMetric {
  label: string
  value: string
}
