'use client'

import { useTheme } from '../lib/theme-context'
import { themes } from '../lib/themes'

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className='flex gap-2 p-4'>
      {Object.keys(themes).map((themeName) => (
        <button
          key={themeName}
          onClick={() => setTheme(themeName as keyof typeof themes)}
          className={`px-4 py-2 rounded border ${
            theme === themeName
              ? 'bg-primary text-white border-primary'
              : 'bg-background text-foreground border-foreground'
          }`}
          style={{
            backgroundColor:
              theme === themeName ? 'var(--primary)' : 'var(--background)',
            color: theme === themeName ? 'white' : 'var(--foreground)',
            borderColor:
              theme === themeName ? 'var(--primary)' : 'var(--foreground)',
          }}
        >
          {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
        </button>
      ))}
    </div>
  )
}
