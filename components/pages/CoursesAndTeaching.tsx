import { type Lang, translator } from '../../lib/i18n'
import Entry, { Dates, EntryLinks } from '../Entry'
import Section from '../Section'

export default function CoursesAndTeaching({ lang }: { lang: Lang }) {
  const t = translator(lang)

  return (
    <>
      <Section id='teaching' title={t('Teaching', 'Docencia')}>
        <Entry
          title={t('Algorithms I', 'Algoritmos I')}
          meta={t(
            'Assistant lecturer, Mechatronic Engineering',
            'Auxiliar de enseñanza, Ingeniería en Mecatrónica',
          )}
        >
          <p>
            {t(
              'National University of Asunción - Engineering School',
              'Universidad Nacional de Asunción - Facultad de Ingeniería',
            )}
          </p>
        </Entry>
        <Entry title='Programación Funcional en Haskell' titleLang='es'>
          <EntryLinks
            links={[
              {
                href: 'https://drive.google.com/open?id=1hKwQ8JaRDSUPoV-IUloNr6DpI3fbt8WT',
                label: t('Course materials', 'Materiales del curso'),
              },
            ]}
          />
        </Entry>
      </Section>

      <Section
        id='schools-and-seminars'
        title={t(
          'Schools and seminars I’ve attended',
          'Escuelas y seminarios a los que asistí',
        )}
      >
        <Entry
          title='DotDev 2026'
          href='https://dotdev.shopify.com/'
          meta={
            <>
              {t(
                'Shopify’s Developer Event, Toronto, Canada',
                'Evento para desarrolladores de Shopify, Toronto, Canadá',
              )}
              , <Dates>{t('July 21–22', '21–22 de julio')}</Dates>
            </>
          }
        />
        <Entry
          title='EPANUM 2019'
          href='https://www.ci2ma.udec.cl/epanum2019/'
        />
        <Entry
          title='Current Trends in Data Science'
          titleLang='en'
          href='http://www.cc.pol.una.py/index.php/2016/06/01/current-trends-in-data-science-seminar/'
        />
        <Entry
          title='Introducción a la Programación Competitiva'
          titleLang='es'
        />
      </Section>
    </>
  )
}
