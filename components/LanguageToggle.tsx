'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { alternatePath, langFromPath } from '../lib/i18n'
import { ParaguayFlag, UsaFlag } from './Flags'

// Shown from 1024px. Below that the switch is in SettingsMenu.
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
      className='absolute top-0 right-13 hidden h-13 w-13 items-center justify-center lg:flex'
    >
      {target === 'es' ? <ParaguayFlag /> : <UsaFlag />}
    </Link>
  )
}
