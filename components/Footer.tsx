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
      className='flex flex-col items-center bg-slate-800 text-gray-200'
    >
      <p className='p-12 text-2xl'>
        {t('Built with Brain & Brawn by', 'Hecho con cerebro y fuerza por')}{' '}
        Elias Maciel - {year}.
      </p>
    </footer>
  )
}
