'use client'

import { toggleTheme } from '../lib/theme'
import ThemeIcon from './ThemeIcon'

// Shown from 1024px. Below that the switch is in SettingsMenu.
export default function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className='absolute top-0 right-0 hidden cursor-pointer p-3.5 text-gray-100 hover:bg-gray-100 hover:text-gray-900 lg:block'
    >
      <ThemeIcon />
    </button>
  )
}
