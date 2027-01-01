import Link from 'next/link'
import React from 'react'

// One item in any list: a job, a degree, a paper, an event.
export default function Entry({
  title,
  href,
  titleLang,
  aside,
  meta,
  large = false,
  children,
}: {
  title: string
  href?: string
  /** Language of the title, when it differs from the page's */
  titleLang?: string
  /** A short note after the title */
  aside?: string
  /** Role, place or source, then dates */
  meta?: React.ReactNode
  large?: boolean
  children?: React.ReactNode
}) {
  return (
    <article className='border-line border-t py-3 first:border-t-0 first:pt-0 lg:py-4'>
      <h3
        className={large ? 'text-pretty' : 'text-lg/6.5 text-pretty lg:text-xl'}
      >
        {href ? (
          <Link
            href={href}
            lang={titleLang}
            {...(href.startsWith('/docs') || href.startsWith('http')
              ? { target: '_blank', rel: 'noreferrer' }
              : {})}
          >
            {title}
          </Link>
        ) : (
          <span lang={titleLang}>{title}</span>
        )}
        {aside && <span className='font-normal'> {aside}</span>}
      </h3>
      {meta && (
        <p className='text-muted mt-1 text-base text-pretty lg:mt-0 lg:text-lg'>
          {meta}
        </p>
      )}
      {children && <div className='mt-2 space-y-2'>{children}</div>}
    </article>
  )
}

// Keeps a date range on one line from lg up; wraps on narrow screens
export function Dates({ children }: { children: React.ReactNode }) {
  return <span className='lg:whitespace-nowrap'>{children}</span>
}

// Links that stand on their own line, tall enough to tap
export function EntryLinks({
  links,
}: {
  links: { href: string; label: string }[]
}) {
  return (
    <p className='flex flex-wrap gap-x-4'>
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          target='_blank'
          rel='noreferrer'
          className='flex min-h-11 items-center lg:min-h-0'
        >
          {label}
        </Link>
      ))}
    </p>
  )
}
