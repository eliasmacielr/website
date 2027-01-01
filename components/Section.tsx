import React from 'react'

// A titled part of a page. From 1024px the title takes the first third.
export default function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      aria-labelledby={id}
      className='mb-12 last:mb-0 lg:mb-16 lg:grid lg:grid-cols-3'
    >
      <h2 id={id} className='mb-3 text-balance lg:mb-0 lg:pr-8'>
        {title}
      </h2>
      <div className='max-w-2xl lg:col-span-2'>{children}</div>
    </section>
  )
}
