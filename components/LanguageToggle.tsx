'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { alternatePath, langFromPath } from '../lib/i18n'
import { ParaguayFlag, UsaFlag } from './Flags'

export default function LanguageToggle() {
  const pathname = usePathname()
  const target = langFromPath(pathname) === 'es' ? 'en' : 'es'
  const label = target === 'es' ? 'Ver en español' : 'View in English'

  return (
    <Link
      href={alternatePath(pathname)}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
      scroll={false}
      className='absolute top-0 right-26 flex h-13 w-13 items-center justify-center lg:right-13'
    >
      {target === 'es' ? <ParaguayFlag /> : <UsaFlag />}
    </Link>
  )
}
