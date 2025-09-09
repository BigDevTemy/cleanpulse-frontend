export type Theme =
  | 'light'
  | 'dark'
  | 'blue'
  | 'green'
  | 'purple'
  | 'laundry'
  | 'cleanpulse'

export const themes: Record<Theme, Record<string, string>> = {
  light: {
    '--background': '#ffffff',
    '--foreground': '#1a202c',
    '--primary': '#2563eb',
    '--secondary': '#64748b',
    '--accent': '#06b6d4',
  },
  dark: {
    '--background': '#0f172a',
    '--foreground': '#f1f5f9',
    '--primary': '#3b82f6',
    '--secondary': '#64748b',
    '--accent': '#06b6d4',
  },
  blue: {
    '--background': '#f0f9ff',
    '--foreground': '#0c4a6e',
    '--primary': '#0369a1',
    '--secondary': '#0284c7',
    '--accent': '#0891b2',
  },
  green: {
    '--background': '#f0fdf4',
    '--foreground': '#14532d',
    '--primary': '#15803d',
    '--secondary': '#16a34a',
    '--accent': '#059669',
  },
  purple: {
    '--background': '#faf5ff',
    '--foreground': '#581c87',
    '--primary': '#7c3aed',
    '--secondary': '#a855f7',
    '--accent': '#c084fc',
  },
  laundry: {
    '--background': '#ffffff',
    '--foreground': '#1e293b',
    '--primary': '#0ea5e9',
    '--secondary': '#38bdf8',
    '--accent': '#06b6d4',
  },
  cleanpulse: {
    '--background': '#f8e4d2',
    '--dashboard-sidebar': '#EAF0F5',
    '--dashboard-color1': '#EAF0F5',
    '--dashboard-color2': '#F3EEE7',
    '--dashboard-color3': '#fff',
    '--foreground': '#2d3748',
    '--primary': '#9ebec8',
    '--secondary': '#f8e4d2',
    '--accent': '#d4a574',
  },
}
