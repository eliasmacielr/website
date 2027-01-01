import { type Lang, translator } from '../../lib/i18n'
import Entry, { EntryLinks } from '../Entry'
import Section from '../Section'

export default function Projects({ lang }: { lang: Lang }) {
  const t = translator(lang)

  return (
    <Section id='projects' title={t('Projects', 'Proyectos')}>
      <Entry title='Turista.com.py' large>
        <p>
          {t(
            'Tourist destinations in Paraguay, with travel agencies, hotels, restaurants, weather forecasts, and everything you need for a perfect stay wherever you choose to go.',
            'Destinos turísticos de Paraguay con agencias de viajes, hoteles, restaurantes, pronóstico del clima y todo lo necesario para una estancia perfecta sin importar el lugar elegido.',
          )}
        </p>
        <EntryLinks
          links={[
            {
              href: 'https://turista.com.py/',
              label: t('Website', 'Sitio web'),
            },
          ]}
        />
      </Entry>
      <Entry title='MSU' large>
        <p>
          {t(
            'R language library for Multivariate Symmetrical Uncertainty measurement and other related estimators.',
            'Biblioteca del lenguaje R para la medición de la incertidumbre simétrica multivariada y otros estimadores relacionados.',
          )}
        </p>
        <p>
          {t(
            'This library is based on the research published in the paper',
            'Esta biblioteca se basa en la investigación publicada en el artículo',
          )}{' '}
          <cite lang='en'>
            Understanding a Version of Multivariate Symmetric Uncertainty to
            assist in Feature Selection
          </cite>
          .
        </p>
        <EntryLinks
          links={[
            {
              href: 'https://cran.r-project.org/web/packages/msu/index.html',
              label: 'CRAN',
            },
            { href: 'https://github.com/eliasmacielr/msu', label: 'GitHub' },
            { href: 'https://arxiv.org/abs/1709.08730', label: 'arXiv' },
            {
              href: 'https://nidtec.pol.una.py/index.php/2017/11/11/contribuciones-de-la-tesis-de-maestria-en-ciencias-de-la-computacion-estan-disponibles-en-comprehensive-r-archive-network-cran/',
              label: 'NIDTEC',
            },
          ]}
        />
      </Entry>
      <Entry title='CABIBESKRY' large>
        <p>
          {t(
            'Control of block iterative algorithms based on the Krylov subspace.',
            'Control de algoritmos bloque iterativo basado en el Subespacio de Krylov.',
          )}
        </p>
        <EntryLinks
          links={[
            {
              href: 'http://www.cc.pol.una.py/~cschaer/CABIBESKRY.html',
              label: t('Project page', 'Página del proyecto'),
            },
          ]}
        />
      </Entry>
    </Section>
  )
}
