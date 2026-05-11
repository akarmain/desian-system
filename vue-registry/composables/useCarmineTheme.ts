// Theme switching composable for Vue 3 + Nuxt.
// SSR-safe: DOM access is delayed until mounted.

import { ref, computed, onMounted } from 'vue'

type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'carmine-theme'

/**
 * Theme switching composable.
 *
 * In Nuxt, call useCarmineTheme() inside setup.
 * To avoid flash, also set data-theme in app.vue useHead():
 *
 * ```ts
 * // app.vue
 * const { theme } = useCarmineTheme()
 * useHead({ htmlAttrs: { 'data-theme': theme } })
 * ```
 *
 * In vanilla Vue / Vite: the composable reads localStorage on mount.
 */
export function useCarmineTheme() {
  const theme = ref<ThemeMode>('dark')

  const isDark = computed(() => theme.value === 'dark')
  const isLight = computed(() => theme.value === 'light')

  const applyTheme = (value: ThemeMode) => {
    if (typeof document === 'undefined') return
    document.documentElement.setAttribute('data-theme', value)
    document.documentElement.classList.toggle('dark', value === 'dark')
    document.documentElement.classList.toggle('light', value === 'light')
  }

  const setTheme = (value: ThemeMode) => {
    theme.value = value
    applyTheme(value)
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, value)
    }
  }

  const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')

  const initTheme = () => {
    // Priority: localStorage → system preference → dark
    let initial: ThemeMode = 'dark'
    let hasStoredTheme = false
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored === 'light' || stored === 'dark') {
        initial = stored
        hasStoredTheme = true
      }
    }
    if (!hasStoredTheme && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
      initial = 'light'
    }
    setTheme(initial)
  }

  onMounted(initTheme)

  return { theme: computed(() => theme.value), isDark, isLight, setTheme, toggleTheme }
}
