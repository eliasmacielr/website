import type { Metadata } from 'next'

export type Lang = 'en' | 'es'

// Returns a picker for inline translations: t('Work', 'Trabajo')
export function translator(lang: Lang) {
  return (en: string, es: string): string => (lang === 'es' ? es : en)
}

export function langFromPath(pathname: string): Lang {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en'
}

// `path` is the English path, e.g. '/projects'. Spanish pages live under /es.
export function localizePath(path: string, lang: Lang): string {
  if (lang === 'en') return path
  return path === '/' ? '/es' : `/es${path}`
}

// The path of the same page in the other language
export function alternatePath(pathname: string): string {
  return langFromPath(pathname) === 'es'
    ? pathname.slice('/es'.length) || '/'
    : localizePath(pathname, 'es')
}

export function pageMetadata(path: string, lang: Lang): Metadata {
  const t = translator(lang)
  return {
    title: t("Elias Maciel's Home Page", 'Sitio web de Elias Maciel'),
    description: t('Home Page of Elias Maciel', 'Sitio web de Elias Maciel'),
    alternates: {
      canonical: localizePath(path, lang),
      languages: {
        en: path,
        es: localizePath(path, 'es'),
        'x-default': path,
      },
    },
  }
}
