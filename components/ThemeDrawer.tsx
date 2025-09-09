'use client'

import { useState } from 'react'
import { useTheme } from '../lib/theme-context'
import { themes } from '../lib/themes'

export default function ThemeDrawer() {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const toggleDrawer = () => setIsOpen(!isOpen)

  return (
    <>
      {/* Drawer Toggle Button */}
      <button
        onClick={toggleDrawer}
        className='p-2 rounded hover:bg-[var(--secondary)]'
        aria-label='Open theme selector'
      >
        <svg
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M12 2L13.09 8.26L19 9L13.09 9.74L12 16L10.91 9.74L5 9L10.91 8.26L12 2Z'
            fill='var(--foreground)'
          />
          <path d='M3 17V19H9V17H3Z' fill='var(--foreground)' />
          <path d='M3 20V22H15V20H3Z' fill='var(--foreground)' />
        </svg>
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 z-40'
          onClick={toggleDrawer}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-[var(--background)] border-l border-[var(--foreground)] z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='p-6'>
          <div className='flex justify-between items-center mb-6'>
            <h3 className='text-lg font-semibold text-[var(--foreground)]'>
              Choose Theme
            </h3>
            <button
              onClick={toggleDrawer}
              className='p-2 rounded hover:bg-[var(--secondary)]'
              aria-label='Close theme selector'
            >
              <svg
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z'
                  fill='var(--foreground)'
                />
              </svg>
            </button>
          </div>

          <div className='space-y-3'>
            {Object.keys(themes).map((themeName) => (
              <button
                key={themeName}
                onClick={() => {
                  setTheme(themeName as keyof typeof themes)
                  setIsOpen(false)
                }}
                className={`w-full p-4 rounded-lg border text-left transition-colors ${
                  theme === themeName
                    ? 'bg-[var(--primary)] text-[var(--background)] border-[var(--primary)]'
                    : 'bg-[var(--background)] text-[var(--foreground)] border-[var(--foreground)] hover:bg-[var(--secondary)]'
                }`}
              >
                <div className='flex items-center justify-between'>
                  <span className='font-medium capitalize'>{themeName}</span>
                  {theme === themeName && (
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z'
                        fill='currentColor'
                      />
                    </svg>
                  )}
                </div>
                <div className='flex mt-2 space-x-2'>
                  <div
                    className='w-4 h-4 rounded-full border border-[var(--foreground)]'
                    style={{
                      backgroundColor:
                        themes[themeName as keyof typeof themes][
                          '--background'
                        ],
                    }}
                  />
                  <div
                    className='w-4 h-4 rounded-full border border-[var(--foreground)]'
                    style={{
                      backgroundColor:
                        themes[themeName as keyof typeof themes]['--primary'],
                    }}
                  />
                  <div
                    className='w-4 h-4 rounded-full border border-[var(--foreground)]'
                    style={{
                      backgroundColor:
                        themes[themeName as keyof typeof themes]['--secondary'],
                    }}
                  />
                  <div
                    className='w-4 h-4 rounded-full border border-[var(--foreground)]'
                    style={{
                      backgroundColor:
                        themes[themeName as keyof typeof themes]['--accent'],
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
