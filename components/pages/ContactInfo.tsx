import Image from 'next/image'
import Link from 'next/link'

import { type Lang, translator } from '../../lib/i18n'
import Entry from '../Entry'
import Section from '../Section'

const profiles = [
  {
    network: 'LinkedIn',
    handle: 'eliasmacielr',
    href: 'https://www.linkedin.com/in/eliasmacielr/',
    logo: '/img/LI-In-Bug.png',
  },
  {
    network: 'GitHub',
    handle: 'eliasmacielr',
    href: 'https://github.com/eliasmacielr',
    logo: '/img/GitHub-Mark-32px.png',
    invertInDark: true,
  },
  {
    network: 'X',
    handle: '@eliasmacielr',
    href: 'https://x.com/eliasmacielr',
    logo: '/img/X_logo.png',
    invertInDark: true,
  },
  {
    network: 'Instagram',
    handle: '@eliasmacielcc',
    href: 'https://www.instagram.com/eliasmacielcc/',
    logo: '/img/Instagram_Glyph_Gradient.png',
  },
  {
    network: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100080232595377',
    logo: '/img/f_logo_RGB-Blue_58.png',
  },
]

export default function ContactInfo({ lang }: { lang: Lang }) {
  const t = translator(lang)

  return (
    <>
      <Section
        id='contact-and-info'
        title={t('Contact Info', 'Información de contacto')}
      >
        <Entry title={t('Google e-mail', 'Correo de Google')}>
          <p>
            <code className='bg-wash px-1 py-0.5 text-base'>
              eliasmacielr at gmail dot com
            </code>
          </p>
        </Entry>
        <Entry
          title={t(
            'UNA institutional e-mail',
            'Correo institucional de la UNA',
          )}
        >
          <p>
            <code className='bg-wash px-1 py-0.5 text-base'>
              emaciel at pol dot una dot py
            </code>
          </p>
        </Entry>
        <Entry title={t('Location', 'Ubicación')} meta='Asunción, Paraguay' />
      </Section>

      <Section id='profiles' title={t('Profiles', 'Perfiles')}>
        {profiles.map(({ network, handle, href, logo, invertInDark }) => (
          <Link
            key={network}
            href={href}
            target='_blank'
            rel='noreferrer'
            className='border-line hover:bg-wash dark:hover:bg-wash flex min-h-14 items-center gap-3 border-t no-underline first:border-t-0 hover:text-blue-900 dark:hover:text-blue-300'
          >
            <Image
              src={logo}
              alt=''
              width={28}
              height={28}
              className={`h-7 w-7 object-contain ${invertInDark ? 'dark:invert' : ''}`}
            />
            <span>
              <b className='block text-lg/5.5 text-gray-800 dark:text-gray-200'>
                {network}
              </b>
              <span className='block text-base/5.5 underline underline-offset-2'>
                {handle ?? t('View profile', 'Ver perfil')}
              </span>
            </span>
          </Link>
        ))}
      </Section>
    </>
  )
}
