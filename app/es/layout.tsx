import React from 'react'

export default function SpanishLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div lang='es'>{children}</div>
}
