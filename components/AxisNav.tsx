'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { langFromPath, pages, translator } from '../lib/i18n'
import Glyph from './Glyphs'

// Page navigation below 1024px: the x axis is the bar, each page is a tick on
// it, and the current page is the plotted point.
export default function AxisNav() {
  const pathname = usePathname()
  const lang = langFromPath(pathname)
  const t = translator(lang)

  return (
    <nav
      lang={lang}
      aria-label={t('Pages', 'Páginas')}
      className='fixed inset-x-0 bottom-0 z-10 h-[calc(var(--dock)+env(safe-area-inset-bottom))] bg-yellow-50 lg:hidden dark:bg-slate-950'
    >
      <div
        className='absolute inset-x-0 top-[7px] flex h-3 items-center text-blue-600 dark:text-blue-400'
        aria-hidden='true'
      >
        <div className='draw-right h-[3px] flex-1 origin-left bg-current' />
        <Glyph name='arrowRight' className='-ml-px h-2.5 w-[13px]' />
        <Glyph name='x' className='mr-1.5 ml-[3px] h-[11px] w-3.5' />
      </div>
      <ul className='absolute top-0 right-5 left-8 grid auto-cols-[minmax(max-content,1fr)] grid-flow-col'>
        {pages(lang).map(({ href, label, short }) => {
          const current = pathname === href
          return (
            <li key={href}>
              <Link
                href={href}
                aria-label={short ? label : undefined}
                aria-current={current ? 'page' : undefined}
                className={`relative block h-(--dock) pt-[29px] text-center text-[15px]/5 whitespace-nowrap text-gray-800 no-underline hover:bg-transparent hover:text-gray-800 focus-visible:-outline-offset-4 dark:text-gray-200 dark:hover:bg-transparent dark:hover:text-gray-200 ${current ? 'font-bold' : ''}`}
              >
                <span
                  aria-hidden='true'
                  className={`absolute left-1/2 h-3.5 -translate-x-1/2 bg-current ${current ? 'top-1.5 w-3.5 rounded-full' : 'top-[9px] w-0.5'}`}
                />
                {short ?? label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
