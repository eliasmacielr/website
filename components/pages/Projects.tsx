import Link from 'next/link'

import { type Lang, translator } from '../../lib/i18n'

export default function Projects({ lang }: { lang: Lang }) {
  const t = translator(lang)

  return (
    <div className='px-8 lg:px-0'>
      <h2 id='projects' className='mb-4'>
        {t('Projects', 'Proyectos')}
      </h2>
      <article className='mb-16'>
        <h3 className='mb-5 lg:mb-0'>Turista.com.py</h3>
        <p>
          {t(
            'Tourist destinations in Paraguay, with travel agencies, hotels, restaurants, weather forecasts, and everything you need for a perfect stay wherever you choose to go.',
            'Destinos turísticos de Paraguay con agencias de viajes, hoteles, restaurantes, pronóstico del clima y todo lo necesario para una estancia perfecta sin importar el lugar elegido.',
          )}
        </p>
        <p>
          <Link href='https://turista.com.py/'>
            {t('[Website]', '[Sitio web]')}
          </Link>
        </p>
      </article>
      <article className='mb-16'>
        <h3 className='mb-5 lg:mb-0'>MSU</h3>
        <p>
          {t(
            'R language library for Multivariate Symmetrical Uncertainty measurement and other related estimators.',
            'Biblioteca del lenguaje R para la medición de la incertidumbre simétrica multivariada y otros estimadores relacionados.',
          )}{' '}
          <Link
            href='https://cran.r-project.org/web/packages/msu/index.html'
            target='_blank'
            rel='noreferrer'
          >
            [CRAN]
          </Link>
          <Link
            href='https://github.com/eliasmacielr/msu'
            target='_blank'
            rel='noreferrer'
          >
            {t('[GitHub repo]', '[Repositorio en GitHub]')}
          </Link>
        </p>
        <p>
          {t(
            'This library is based on the research published in the paper',
            'Esta biblioteca se basa en la investigación publicada en el artículo',
          )}{' '}
          <cite>
            Understanding a Version of Multivariate Symmetric Uncertainty to
            assist in Feature Selection
          </cite>
          .{' '}
          <Link
            href='https://arxiv.org/abs/1709.08730'
            target='_blank'
            rel='noreferrer'
          >
            [arXiv]
          </Link>
        </p>
        <p>
          <Link
            href='https://nidtec.pol.una.py/index.php/2017/11/11/contribuciones-de-la-tesis-de-maestria-en-ciencias-de-la-computacion-estan-disponibles-en-comprehensive-r-archive-network-cran/'
            target='_blank'
            rel='noreferrer'
          >
            {t('[NIDTEC publication]', '[Publicación del NIDTEC]')}
          </Link>
        </p>
      </article>
      <article className='mb-16'>
        <h3 className='mb-5 lg:mb-0'>CABIBESKRY</h3>
        <p>
          {t(
            'Control of block iterative algorithms based on the Krylov subspace.',
            'Control de algoritmos bloque iterativo basado en el Subespacio de Krylov.',
          )}
        </p>
        <Link
          href='http://www.cc.pol.una.py/~cschaer/CABIBESKRY.html'
          target='_blank'
          rel='noreferrer'
        >
          {t('[Project page]', '[Página del proyecto]')}
        </Link>
      </article>
    </div>
  )
}
