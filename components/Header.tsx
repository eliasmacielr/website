'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { langFromPath, pages, translator } from '../lib/i18n'
import Glyph from './Glyphs'
import LanguageToggle from './LanguageToggle'
import SettingsMenu from './SettingsMenu'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const pathname = usePathname()
  const lang = langFromPath(pathname)
  const t = translator(lang)

  // The root layout is shared by both languages, so its <html lang> is always
  // rendered as English. Keep it in step with the page being shown.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <header
      lang={lang}
      className='relative bg-slate-800 py-4 pr-5 pl-10 text-gray-200 lg:flex lg:flex-col lg:items-center lg:p-0'
    >
      <LanguageToggle />
      <ThemeToggle label={t('Toggle dark mode', 'Cambiar modo oscuro')} />
      <SettingsMenu />
      <Glyph name='lambda' className='mb-4 h-[18px] w-[15px] lg:hidden' />
      <h1 className='text-[32px]/9 lg:px-6 lg:pt-16 lg:pb-6 lg:text-center lg:text-5xl'>
        {t('Elias Maciel’s', 'Sitio web de')} <br />{' '}
        {t('Home Page', 'Elias Maciel')}
      </h1>
      {/* Below 1024px the pages are on the x axis: see AxisNav */}
      <nav
        aria-label={t('Pages', 'Páginas')}
        className='hidden lg:flex lg:justify-center lg:gap-8 lg:py-4 lg:text-xl'
      >
        {pages(lang).map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className='px-8 py-1 aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-6'
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
