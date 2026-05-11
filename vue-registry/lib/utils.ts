// Utility functions for Vue components
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge CSS classes with Tailwind-aware conflict resolution
 * Combines clsx (flexible class names) + tailwind-merge (conflict detection)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Check if window is available (for SSR safety)
 */
export const isClient = typeof window !== 'undefined'

/**
 * Create a unique ID for form elements, dialogs, etc.
 */
export function createId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Safely get computed style value
 */
export function getCSSVariable(varName: string): string {
  if (!isClient) return ''
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
}

/**
 * Debounce function for event handlers
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}
