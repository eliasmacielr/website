'use client'

import { usePathname } from 'next/navigation'

import { langFromPath, translator } from '../lib/i18n'

export default function Footer() {
  const lang = langFromPath(usePathname())
  const t = translator(lang)
  const date = new Date()
  const year = date.getFullYear()

  return (
    <footer
      lang={lang}
      className='bg-slate-800 pt-8 pr-5 pb-[calc(2rem+var(--dock)+env(safe-area-inset-bottom))] pl-10 text-gray-200 lg:p-12 lg:text-center'
    >
      <p className='text-base lg:text-2xl'>
        {t('Built with Brain & Brawn by', 'Hecho con cerebro y fuerza por')}{' '}
        Elias Maciel - <span suppressHydrationWarning>{year}</span>.
      </p>
    </footer>
  )
}
