'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { type Lang, translator } from '../../lib/i18n'

export default function Home({ lang }: { lang: Lang }) {
  const t = translator(lang)

  const size = useWindowSize()

  function useWindowSize() {
    // Initialize state with undefined width/height so server and client renders match
    // Learn more here: https://joshwcomeau.com/react/the-perils-of-rehydration/
    const [windowSize, setWindowSize] = useState({
      width: 0,
      height: 0,
    })

    useEffect(() => {
      // only execute all the code below in client side
      // Handler to call on window resize
      function handleResize() {
        // Set window width/height to state
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        })
      }

      window.addEventListener('resize', handleResize)

      // Call handler right away so state gets updated with initial window size
      handleResize()

      return () => window.removeEventListener('resize', handleResize)
    }, [])

    return windowSize
  }

  return (
    <div className='px-8 lg:px-0'>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='interests' className='mb-4 italic lg:mb-0'>
          {t('Interests', 'Intereses')}
        </h2>
        <div className='col-span-2'>
          <p>
            {t(
              'My main area of interest is computer science. In particular, geometric numerical methods, linear algebra and numerical linear algebra. I am also interested in artificial intelligence and full-stack software engineering.',
              'Mi principal área de interés son las ciencias de la computación. En particular los métodos numéricos geométricos, el álgebra lineal y álgebra lineal numérica. También me interesan la inteligencia artificial y la ingeniería de sistemas de software.',
            )}
          </p>
          <p>
            {t(
              'My hobbies include studying music with the bass guitar and practicing Brazilian Jiu-Jitsu.',
              'Mis hobbies incluyen estudiar música con el bajo eléctrico y practicar Jiu-Jitsu.',
            )}
          </p>
        </div>
      </section>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='work' className='mb-4 italic lg:mb-0'>
          {t('Work', 'Trabajo')}
        </h2>
        <div className='col-span-2'>
          <dl className='mb-8'>
            <dt>
              <p className='font-bold'>
                {t('Freelancer', 'Independiente')}
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Full-stack Engineer, June 2023-present.',
                  'Ingeniero de software full-stack, junio de 2023-actualidad.',
                )}
              </p>
            </dd>
          </dl>
          <dl className='mb-8'>
            <dt>
              <p className='font-bold'>
                <Link href='https://shoptechs.com'>Shop Techs</Link>{' '}
                {t('(formerly Logo Media)', '(antes llamada Logo Media)')}
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Frontend Engineer, March 2023-June 2023.',
                  'Ingeniero de frontend, marzo de 2023-junio de 2023.',
                )}
              </p>
            </dd>
          </dl>
          <dl className='mb-8'>
            <dt>
              <p className='font-bold'>
                VR Products I LLC (
                <Link href='https://vaperanger.com'>Vaperanger</Link>)
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Fullstack Engineer, December 2020-January 2023.',
                  'Ingeniero de software fullstack, diciembre de 2020-enero de 2023.',
                )}
              </p>
            </dd>
          </dl>
          <dl className='mb-8'>
            <dt>
              <p className='font-bold'>
                <a href='https://konecta.com.py/'>Konecta - Software Factory</a>
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Fullstack Engineer, September 2017-October 2018.',
                  'Ingeniero de software fullstack, septiembre de 2017-octubre de 2018.',
                )}
              </p>
            </dd>
          </dl>
          <dl className='mb-8'>
            <dt>
              <p className='font-bold'>
                <a href='https://www.pol.una.py/archivos/concursos/160711-concurso-cia-programadores-junior-v2.pdf'>
                  Cluster de Investigación Aplicada (CIA) &mdash; FP-UNA
                </a>
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Junior Software Analyst, September-December 2015.',
                  'Analista Junior de Software, septiembre-diciembre de 2015.',
                )}
              </p>
            </dd>
          </dl>
        </div>
      </section>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='education' className='mb-4 lg:mb-0'>
          {t('Education', 'Educación')}
        </h2>
        <div className='col-span-2'>
          <dl className='mb-8'>
            <dt>
              <p>
                {t(
                  'National University of Asuncion',
                  'Universidad Nacional de Asunción',
                )}
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Master of Science in Computer Science, 2021',
                  'Maestría en Ciencias de la Computación, 2021',
                )}
                <br />
                {t(
                  'Advisors: Christian Schaerer and Inocencio Ortiz',
                  'Tutores: Christian Schaerer e Inocencio Ortiz',
                )}
                <br />
                {t(
                  'Thesis: Proposal of Geometric Integrator for Nonconservative, Nonholonomic Mechanical Systems',
                  'Tesis: Propuesta de Integrador Geométrico para Sistemas Mecánicos No Conservativos y No Holonómicos',
                )}
              </p>
            </dd>
          </dl>
          <dl>
            <dt>
              <p>
                {t(
                  'National University of Asuncion',
                  'Universidad Nacional de Asunción',
                )}
              </p>
            </dt>
            <dd>
              <p>
                {t(
                  'Bachelor of Science in Information Technology, 2017',
                  'Licenciatura en Ciencias Informáticas, 2017',
                )}
                <br />
                {t(
                  'Advisor: Christian Schaerer',
                  'Tutor: Christian Schaerer',
                )}
                <br />
                {t(
                  'Thesis: Evaluation of Block Conjugate Gradient for a Single Right-Hand Side',
                  'Tesis: Evaluación de Gradiente Conjugado por Bloques para un Lado Derecho',
                )}{' '}
                <Link href='https://nidtec.pol.una.py/~cschaer/Tesis-Elias%20Maciel.pdf'>
                  [PDF]
                </Link>
              </p>
            </dd>
          </dl>
        </div>
      </section>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='publications'>{t('Publications', 'Publicaciones')}</h2>
        <div className='col-span-2'>
          <ul>
            <li className='my-4'>
              <h3>
                A Herglotz-based integrator for nonholonomic mechanical systems
              </h3>
              <Link
                className='block w-50 truncate text-ellipsis'
                href='https://www.aimspress.com/article/doi/10.3934/jgm.2023012'
                target='_blank'
              >
                https://www.aimspress.com/article/doi/10.3934/jgm.2023012
              </Link>
              <p>{t('February 2023', 'Febrero de 2023')}</p>
            </li>
          </ul>
          <ul>
            <li>
              <h3>
                A comparison of geometric integrators for nonconservative and
                nonholonomic systems
              </h3>
              <Link
                className='block w-50 truncate text-ellipsis'
                href='https://cilamce.com.br/anais/arearestrita/apresentacoes/182/8449.pdf'
                target='_blank'
              >
                https://cilamce.com.br/anais/arearestrita/apresentacoes/182/8449.pdf
              </Link>
              <p>{t('November 2020', 'Noviembre de 2020')}</p>
            </li>
          </ul>
        </div>
      </section>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='conferences-and-meetings' className='mb-4 lg:mb-0'>
          {t('Conferences and meetings', 'Conferencias y encuentros')}
        </h2>
        <div className='col-span-2'>
          <ul>
            <li>
              <Link href='https://dotdev.shopify.com/'>
                DotDev 2026 - Shopify&apos;s Developer Event in Toronto, Canada, July 21-22.
              </Link>
            </li>
            <li>
              {t(
                'CILAMCE 2020, XLI Ibero-Latin American Congress on Computational Methods in Engineering, 16 - 19 November, 2020 - On-line.',
                'CILAMCE 2020, XLI Congresso Ibero-Latino-Americano de Métodos Computacionais em Engenharia, 16 - 19 de noviembre de 2020 - En línea.',
              )}
            </li>
            <li>
              <Link
                href='http://sociedadcientifica.org.py/encuentrodeinvestigadores-convocatoria-2020/'
                target='_blank'
              >
                V Encuentro de Investigadores
              </Link>
              {t(
                ', 9 - 12 November, 2020 - Online.',
                ', 9 - 12 de noviembre de 2020 - Online.',
              )}
            </li>
            <li>
              <Link
                href='http://sociedadcientifica.org.py/un-encuentro-para-celebrar-y-discutir-la-ciencia-que-se-construye-en-paraguay/'
                target='_blank'
              >
                IV Encuentro de Investigadores
              </Link>
              {t(
                ', 6 - 8 November, 2019 - Sociedad Científica del Paraguay, Asunción, Paraguay.',
                ', 6 - 8 de noviembre de 2019 - Sociedad Científica del Paraguay, Asunción, Paraguay.',
              )}
            </li>
            <li>
              <Link
                href='http://sociedadcientifica.org.py/el-22-de-agosto-inicia-el-ii-encuentro-de-investigadores/'
                target='_blank'
              >
                II Encuentro de investigadores
              </Link>
              {t(
                ', 22 - 25 August, 2017 - Sociedad Científica del Paraguay, Asunción, Paraguay.',
                ', 22 - 25 de agosto de 2017 - Sociedad Científica del Paraguay, Asunción, Paraguay.',
              )}
            </li>
            <li>
              <Link
                href='http://www.cc.pol.una.py/events/metting-in-applied-scientific-computing/'
                target='_blank'
              >
                Meeting in Applied Scientific Computing
              </Link>
              {t(
                ', Thursday 20/July/2017 9:00 hs NIDTEC - Facultad Politécnica - San Lorenzo, Paraguay.',
                ', jueves 20 de julio de 2017, 9:00 hs, NIDTEC - Facultad Politécnica - San Lorenzo, Paraguay.',
              )}
            </li>
            <li>
              <Link
                href='http://www.epacis.net/ccis2016/en/index.php'
                target='_blank'
              >
                CCIS 2016 - 4th Conference of Computational Interdisciplinary
                Sciences
              </Link>
              {t(
                ', November 7th - 10th, 2016 - São José dos Campos, SP, Brazil.',
                ', 7 - 10 de noviembre de 2016 - São José dos Campos, SP, Brasil.',
              )}
            </li>
          </ul>
        </div>
      </section>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='posters-and-presentations' className='mb-4 lg:mb-0'>
          {t('Posters and presentations', 'Pósteres y presentaciones')}
        </h2>
        <div className='col-span-2'>
          <ul>
            <li>
              <Link
                href='/docs/Integrador_geom_trico_de_contacto_con_restricciones_no_holon_micas___Poster_V_Encuentro_de_Investigadores_2020.pdf'
                target='_blank'
              >
                Integrador geométrico de contacto con restricciones no
                holonómicas
              </Link>
            </li>
            <li>
              <Link
                href='/docs/Presentaci_n_de_Integrador_de_Contacto_para_el_Disco_Controlado_que_rueda_sin_deslizamiento.pdf'
                target='_blank'
              >
                Integrador de Contacto para el Disco Controlado que rueda sin
                deslizamiento
              </Link>
            </li>
            <li>
              <Link
                href='/docs/SpMV_and_SpMM_Performance_Measurement___CCIS_2016.pdf'
                target='_blank'
              >
                SpMV and SpMM Performance Measurement
              </Link>
            </li>
            <li>
              <Link href='/docs/WPFG___Presentaci_n.pdf' target='_blank'>
                Evaluación de las rutinas de multiplicación sobre matrices
                dispersas
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <section className='mb-16 lg:grid lg:grid-cols-3'>
        <h2 id='awards' className='mt-4 mb-6 lg:mt-0 lg:mb-0'>
          {t('Awards', 'Reconocimientos')}
        </h2>
        <div className='col-span-2'>
          <ul>
            <li>
              <b>{t('Merit Honor', 'Honor al Mérito')}</b>
              {t(
                ', National University of Asuncion - 2018.',
                ', Universidad Nacional de Asunción - 2018.',
              )}
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
