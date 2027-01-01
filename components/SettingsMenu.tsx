'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { alternatePath, langFromPath, translator } from '../lib/i18n'
import { toggleTheme } from '../lib/theme'
import { ParaguayFlag, UsaFlag } from './Flags'
import ThemeIcon from './ThemeIcon'

const rowClass =
  'flex min-h-13 w-full cursor-pointer items-center gap-3 px-4 text-left text-lg whitespace-nowrap text-gray-100 no-underline hover:bg-gray-100 hover:text-gray-900 focus-visible:-outline-offset-4'

// Language and theme below 1024px, behind one named button.
export default function SettingsMenu() {
  const pathname = usePathname()
  const lang = langFromPath(pathname)
  const t = translator(lang)
  const target = lang === 'es' ? 'en' : 'es'
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) return
    previousPathname.current = pathname
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false)
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={menu} className='absolute top-0 right-0 lg:hidden'>
      <button
        ref={button}
        type='button'
        aria-expanded={open}
        aria-controls='settings'
        onClick={() => setOpen(!open)}
        className='flex h-13 cursor-pointer items-center gap-2 pr-5 pl-4 text-lg text-gray-100 focus-visible:-outline-offset-4'
      >
        {t('Settings', 'Ajustes')}
        <svg
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
          strokeWidth='1.5'
          stroke='currentColor'
          className='h-6 w-6'
          aria-hidden='true'
        >
          <path
            strokeLinecap='round'
            d={open ? 'M6 6l12 12M18 6 6 18' : 'M3.75 9h16.5m-16.5 6.75h16.5'}
          />
        </svg>
      </button>
      <div
        id='settings'
        hidden={!open}
        className='absolute top-13 right-5 z-30 border border-slate-600 bg-slate-800'
      >
        <Link
          href={alternatePath(pathname)}
          hrefLang={target}
          lang={target}
          scroll={false}
          onClick={() => setOpen(false)}
          className={rowClass}
        >
          {target === 'es' ? <ParaguayFlag /> : <UsaFlag />}
          {target === 'es' ? 'Ver en español' : 'View in English'}
        </Link>
        <button
          type='button'
          onClick={toggleTheme}
          className={`${rowClass} border-t border-slate-600`}
        >
          <span className='flex w-[30px] justify-center'>
            <ThemeIcon />
          </span>
          <span className='dark:hidden'>{t('Dark mode', 'Modo oscuro')}</span>
          <span className='hidden dark:inline'>
            {t('Light mode', 'Modo claro')}
          </span>
        </button>
      </div>
    </div>
  )
}
