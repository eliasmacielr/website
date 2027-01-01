import Link from 'next/link'

import { type Lang, translator } from '../../lib/i18n'

export default function CoursesAndTeaching({ lang }: { lang: Lang }) {
  const t = translator(lang)

  return (
    <div className='px-8 lg:px-0'>
      <h2 id='teaching' className='mb-4'>
        {t('Teaching', 'Docencia')}
      </h2>
      <dl className='mb-12'>
        <dt>
          <p className='font-bold'>{t('Algorithms I', 'Algoritmos I')}</p>
        </dt>
        <dd>
          <p>
            {t(
              'National University of Asunción - Engineering School',
              'Universidad Nacional de Asunción - Facultad de Ingeniería',
            )}
            <br />
            {t('Mechatronic Engineering', 'Ingeniería en Mecatrónica')}
            <br />
            {t('Assistant lecturer', 'Auxiliar de enseñanza')}
          </p>
        </dd>
      </dl>
      <dl className='mb-12'>
        <dt>
          <p className='font-bold'>Programación Funcional en Haskell</p>
        </dt>
        <dd>
          <p>
            <Link
              href='https://drive.google.com/open?id=1hKwQ8JaRDSUPoV-IUloNr6DpI3fbt8WT'
              target='_blank'
              rel='noreferrer'
            >
              {t('[materials]', '[materiales]')}
            </Link>
          </p>
        </dd>
      </dl>

      <h2 id='schools-and-seminars' className='mb-4'>
        {t(
          "Schools and seminars I've attended",
          'Escuelas y seminarios a los que asistí',
        )}
      </h2>
      <ul>
        <li className='mb-2'>
          <p>
            <Link href='https://dotdev.shopify.com/'>
              DotDev 2026 - Shopify&apos;s Developer Event in Toronto, Canada, July 21-22.
            </Link>
          </p>
        </li>
        <li className='mb-2'>
          <p>
            <Link href='https://www.ci2ma.udec.cl/epanum2019/'>
              EPANUM 2019
            </Link>
          </p>
        </li>
        <li className='mb-2'>
          <p>
            <Link
              href='http://www.cc.pol.una.py/index.php/2016/06/01/current-trends-in-data-science-seminar/'
              target='_blank'
              rel='noreferrer'
            >
              Current Trends in Data Science
            </Link>
          </p>
        </li>
        <li className='mb-2'>
          <p>
            <Link href='#'>Introducción a la Programación Competitiva</Link>
          </p>
        </li>
      </ul>
    </div>
  )
}
