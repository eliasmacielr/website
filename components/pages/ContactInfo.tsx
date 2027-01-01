import Link from 'next/link'
import Image from 'next/image'

import { type Lang, translator } from '../../lib/i18n'

export default function ContactInfo({ lang }: { lang: Lang }) {
  const t = translator(lang)

  return (
    <div className='px-8 lg:px-0'>
      <h2 id='contact-and-info' className='mb-4'>
        {t('Contact Info', 'Información de contacto')}
      </h2>

      <address className='mb-8'>
        Elias Maciel R.
        <br />
        {t('Google e-mail:', 'Correo de Google:')}{' '}
        <code>eliasmacielr at gmail dot com</code>
        <br />
        {t('UNA institutional e-mail:', 'Correo institucional de la UNA:')}{' '}
        <code>emaciel at pol dot una dot py</code>
        <br />
        Asunción
        <br />
        Paraguay
      </address>

      <div className='mb-8 flex w-fit flex-col gap-4'>
        <Link
          href='https://www.linkedin.com/in/eliasmacielr/'
          target='_blank'
          rel='noreferrer'
          className='flex flex-grow-0 flex-row gap-4'
        >
          <Image
            src='/img/LI-In-Bug.png'
            alt={t('LinkedIn Logo', 'Logo de LinkedIn')}
            width={38}
            height={32}
          />
          eliasmacielr
        </Link>
        <Link
          href='https://github.com/eliasmacielr'
          target='_blank'
          rel='noreferrer'
          className='flex flex-row gap-4'
        >
          <Image
            src='/img/GitHub-Mark-32px.png'
            alt={t('GitHub Logo', 'Logo de GitHub')}
            className='dark:invert'
            width={32}
            height={32}
          />
          eliasmacielr
        </Link>
        <Link
          href='https://x.com/eliasmacielr'
          target='_blank'
          rel='noreferrer'
          className='flex flex-row gap-4'
        >
          <Image
            src='/img/X_logo.png'
            alt={t('X Logo', 'Logo de X')}
            className='dark:invert'
            width={32}
            height={32}
          />
          @eliasmacielr
        </Link>
        <Link
          href='https://www.instagram.com/eliasmacielcc/'
          target='_blank'
          rel='noreferrer'
          className='flex flex-row gap-4'
        >
          <Image
            src='/img/Instagram_Glyph_Gradient.png'
            alt={t('Instagram Logo', 'Logo de Instagram')}
            width={32}
            height={32}
          />
          @eliasmacielcc
        </Link>
        <Link
          href='https://www.facebook.com/profile.php?id=100080232595377'
          target='_blank'
          rel='noreferrer'
          className='flex flex-row gap-4'
        >
          <Image
            src='/img/f_logo_RGB-Blue_58.png'
            alt={t('Facebook Logo', 'Logo de Facebook')}
            width={32}
            height={32}
          />
          100080232595377
        </Link>
      </div>
    </div>
  )
}
