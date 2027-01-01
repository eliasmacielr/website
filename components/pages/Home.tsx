import Link from 'next/link'

import { type Lang, translator } from '../../lib/i18n'
import Entry, { Dates } from '../Entry'
import Section from '../Section'

export default function Home({ lang }: { lang: Lang }) {
  const t = translator(lang)
  const university = t(
    'National University of Asuncion',
    'Universidad Nacional de Asunción',
  )
  const scientificSociety = 'Sociedad Científica del Paraguay, Asunción'

  return (
    <>
      <Section id='interests' title={t('Interests', 'Intereses')}>
        <div className='space-y-2'>
          <p>
            {t(
              'My main area of interest is computer science. In particular, geometric numerical methods, linear algebra and numerical linear algebra. I am also interested in artificial intelligence and fullstack engineering.',
              'Mi principal área de interés son las ciencias de la computación. En particular los métodos numéricos geométricos, el álgebra lineal y álgebra lineal numérica. También me interesan la inteligencia artificial y la ingeniería fullstack.',
            )}
          </p>
          <p>
            {t(
              'My hobbies include studying music with the bass guitar and practicing Brazilian Jiu-Jitsu.',
              'Mis hobbies incluyen estudiar música con el bajo eléctrico y practicar Jiu-Jitsu.',
            )}
          </p>
        </div>
      </Section>

      <Section id='work' title={t('Work', 'Trabajo')}>
        <Entry
          title={t('Independent Consultant', 'Consultor Independiente')}
          meta={
            <>
              {t('AI Trainer and Fullstack Engineer', 'Entrenador de IA e Ingeniero Fullstack')},{' '}
              <Dates>
                {t('December 2026 - present', 'Diciembre de 2026 - actualidad')}
              </Dates>
            </>
          }
        />
        <Entry
          title={t('Freelancer', 'Independiente')}
          meta={
            <>
              {t('Fullstack Engineer', 'Ingeniero Fullstack')},{' '}
              <Dates>
                {t('June 2023 - present', 'Junio de 2023 - actualidad')}
              </Dates>
            </>
          }
        />
        <Entry
          title='Shop Techs'
          href='https://shoptechs.com'
          aside={t('(formerly Logo Media)', '(antes llamada Logo Media)')}
          meta={
            <>
              {t('Frontend Engineer', 'Ingeniero de Frontend')},{' '}
              <Dates>{t('March 2023 - June 2023', 'Marzo - Junio de 2023')}</Dates>
            </>
          }
        />
        <Entry
          title='Vaperanger'
          href='https://vaperanger.com'
          aside='(VR Products I LLC)'
          meta={
            <>
              {t('Fullstack Engineer', 'Ingeniero Fullstack')},{' '}
              <Dates>
                {t(
                  'December 2020 - January 2023',
                  'Diciembre de 2020 - Enero de 2023',
                )}
              </Dates>
            </>
          }
        />
        <Entry
          title='Konecta - Software Factory'
          href='https://konecta.com.py/'
          meta={
            <>
              {t('Fullstack Engineer', 'Ingeniero Fullstack')},{' '}
              <Dates>
                {t(
                  'September 2017-October 2018',
                  'Septiembre de 2017 - Octubre de 2018',
                )}
              </Dates>
            </>
          }
        />
        <Entry
          title='Cluster de Investigación Aplicada (CIA) — FP-UNA'
          titleLang='es'
          href='https://www.pol.una.py/archivos/concursos/160711-concurso-cia-programadores-junior-v2.pdf'
          meta={
            <>
              {t('Junior Software Analyst', 'Analista Junior de Software')},{' '}
              <Dates>
                {t('September - December 2015', 'Septiembre - Diciembre de 2015')}
              </Dates>
            </>
          }
        />
      </Section>

      <Section id='education' title={t('Education', 'Educación')}>
        <Entry
          title={t(
            'Master of Science in Computer Science',
            'Maestría en Ciencias de la Computación',
          )}
          meta={`${university}, 2021`}
        >
          <p>
            {t(
              'Advisors: Christian E. Schaerer and Inocencio Ortiz',
              'Tutores: Christian E. Schaerer e Inocencio Ortiz',
            )}
            <br />
            {t(
              'Thesis: Proposal of Geometric Integrator for Nonconservative, Nonholonomic Mechanical Systems',
              'Tesis: Propuesta de Integrador Geométrico para Sistemas Mecánicos No Conservativos y No Holonómicos',
            )}
          </p>
        </Entry>
        <Entry
          title={t(
            'Bachelor of Science in Information Technology',
            'Licenciatura en Ciencias Informáticas',
          )}
          meta={`${university}, 2017`}
        >
          <p>
            {t('Advisor: Christian E. Schaerer', 'Tutor: Christian E. Schaerer')}
            <br />
            {t(
              'Thesis: Evaluation of Block Conjugate Gradient for a Single Right-Hand Side',
              'Tesis: Evaluación de Gradiente Conjugado por Bloques para un Lado Derecho',
            )}{' '}
            <Link href='https://nidtec.pol.una.py/~cschaer/Tesis-Elias%20Maciel.pdf'>
              [PDF]
            </Link>
          </p>
        </Entry>
      </Section>

      <Section id='publications' title={t('Publications', 'Publicaciones')}>
        <Entry
          title='A Herglotz-based integrator for nonholonomic mechanical systems'
          titleLang='en'
          href='https://www.aimspress.com/article/doi/10.3934/jgm.2023012'
          meta={`aimspress.com, ${t('February 2023', 'febrero de 2023')}`}
        />
        <Entry
          title='A comparison of geometric integrators for nonconservative and nonholonomic systems'
          titleLang='en'
          href='https://cilamce.com.br/anais/arearestrita/apresentacoes/182/8449.pdf'
          meta={`cilamce.com.br, ${t('November 2020', 'noviembre de 2020')}`}
        />
      </Section>

      <Section
        id='conferences-and-meetings'
        title={t('Conferences and meetings', 'Conferencias y encuentros')}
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
          title='CILAMCE 2020'
          meta={
            <>
              {t(
                'XLI Ibero-Latin American Congress on Computational Methods in Engineering, online',
                'XLI Congresso Ibero-Latino-Americano de Métodos Computacionais em Engenharia, en línea',
              )}
              ,{' '}
              <Dates>
                {t('November 16–19, 2020', '16–19 de noviembre de 2020')}
              </Dates>
            </>
          }
        />
        <Entry
          title='V Encuentro de Investigadores'
          titleLang='es'
          href='http://sociedadcientifica.org.py/encuentrodeinvestigadores-convocatoria-2020/'
          meta={
            <>
              {t('Online', 'En línea')},{' '}
              <Dates>
                {t('November 9–12, 2020', '9–12 de noviembre de 2020')}
              </Dates>
            </>
          }
        />
        <Entry
          title='IV Encuentro de Investigadores'
          titleLang='es'
          href='http://sociedadcientifica.org.py/un-encuentro-para-celebrar-y-discutir-la-ciencia-que-se-construye-en-paraguay/'
          meta={
            <>
              {scientificSociety}, Paraguay,{' '}
              <Dates>
                {t('November 6–8, 2019', '6–8 de noviembre de 2019')}
              </Dates>
            </>
          }
        />
        <Entry
          title='II Encuentro de Investigadores'
          titleLang='es'
          href='http://sociedadcientifica.org.py/el-22-de-agosto-inicia-el-ii-encuentro-de-investigadores/'
          meta={
            <>
              {scientificSociety}, Paraguay,{' '}
              <Dates>
                {t('August 22–25, 2017', '22–25 de agosto de 2017')}
              </Dates>
            </>
          }
        />
        <Entry
          title='Meeting in Applied Scientific Computing'
          titleLang='en'
          href='http://www.cc.pol.una.py/events/metting-in-applied-scientific-computing/'
          meta={
            <>
              NIDTEC, Facultad Politécnica, San Lorenzo, Paraguay,{' '}
              <Dates>{t('July 20, 2017', '20 de julio de 2017')}</Dates>
            </>
          }
        />
        <Entry
          title='CCIS 2016'
          href='http://www.epacis.net/ccis2016/en/index.php'
          meta={
            <>
              4th Conference of Computational Interdisciplinary Sciences, São
              José dos Campos, SP, {t('Brazil', 'Brasil')},{' '}
              <Dates>
                {t('November 7–10, 2016', '7–10 de noviembre de 2016')}
              </Dates>
            </>
          }
        />
      </Section>

      <Section
        id='posters-and-presentations'
        title={t('Posters and presentations', 'Pósteres y presentaciones')}
      >
        <Entry
          title='Integrador geométrico de contacto con restricciones no holonómicas'
          titleLang='es'
          href='/docs/Integrador_geom_trico_de_contacto_con_restricciones_no_holon_micas___Poster_V_Encuentro_de_Investigadores_2020.pdf'
          meta='PDF'
        />
        <Entry
          title='Integrador de Contacto para el Disco Controlado que rueda sin deslizamiento'
          titleLang='es'
          href='/docs/Presentaci_n_de_Integrador_de_Contacto_para_el_Disco_Controlado_que_rueda_sin_deslizamiento.pdf'
          meta='PDF'
        />
        <Entry
          title='SpMV and SpMM Performance Measurement'
          titleLang='en'
          href='/docs/SpMV_and_SpMM_Performance_Measurement___CCIS_2016.pdf'
          meta='PDF'
        />
        <Entry
          title='Evaluación de las rutinas de multiplicación sobre matrices dispersas'
          titleLang='es'
          href='/docs/WPFG___Presentaci_n.pdf'
          meta='PDF'
        />
      </Section>

      <Section id='awards' title={t('Awards', 'Reconocimientos')}>
        <Entry
          title={t('Merit Honor', 'Honor al Mérito')}
          meta={`${university}, 2018`}
        />
      </Section>
    </>
  )
}
