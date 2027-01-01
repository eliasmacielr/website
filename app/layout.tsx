import type { Metadata } from 'next'
import localFont from 'next/font/local'
import React from 'react'

import './globals.css'

import Header from '../components/Header'
import Footer from '../components/Footer'
import AxisNav from '../components/AxisNav'
import PhoneYAxis from '../components/PhoneYAxis'
import XAxis from '../components/XAxis'
import YAxis from '../components/YAxis'
import Overlay from '../components/Overlay'

// Preloaded, with a fallback adjusted to the same metrics so that text doesn't
// move when the font arrives. See fonts/README.md for how the files were made.
const cmuSerif = localFont({
  src: [
    { path: '../fonts/cmu-serif-latin-500-roman.woff2', weight: '400' },
    { path: '../fonts/cmu-serif-latin-700-roman.woff2', weight: '700' },
  ],
  variable: '--font-cmu-serif',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

// Only a few pages have italics, so this one loads when it is first needed
const cmuSerifItalic = localFont({
  src: '../fonts/cmu-serif-latin-500-italic.woff2',
  weight: '400',
  style: 'italic',
  variable: '--font-cmu-serif-italic',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.eliasmacielr.org'),
  title: "Elias Maciel's Home Page",
  description: 'Home Page of Elias Maciel',
  keywords: [
    'Elias Maciel',
    'Elias',
    'Maciel',
    'Computer Science',
    'Computer',
    'Science',
    'Web Development',
    'Web',
    'Development',
    'Lambda',
    'Sigma',
  ],
  authors: [{ name: 'Elias Maciel', url: 'eliasmacielr.org' }],
  creator: 'Elias Maciel',
  publisher: 'Elias Maciel',
  icons: {
    icon: '/favicon.svg',
  },
  verification: {
    google: 'FrZcpKTMcwGimHMN3SklTRWHn6f_70mft1wwDln8Cas',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  // Lets the navigation bar reach the bottom edge on phones with a home bar
  viewportFit: 'cover',
  colorScheme: 'light dark',
}

// Runs before first paint to avoid a flash of the wrong theme. An explicit choice
// saved by ThemeToggle wins; otherwise the system preference is followed.
const themeScript = `(function () {
  var query = window.matchMedia('(prefers-color-scheme: dark)')
  function applyTheme() {
    var saved = null
    try {
      saved = localStorage.getItem('theme')
    } catch (e) {}
    document.documentElement.classList.toggle(
      'dark',
      saved ? saved === 'dark' : query.matches
    )
  }
  applyTheme()
  query.addEventListener('change', applyTheme)
})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang='en'
      className={`${cmuSerif.variable} ${cmuSerifItalic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        <main className='mx-auto w-full max-w-screen-xl pt-8 pr-5 pb-12 pl-10 lg:px-8 lg:py-16'>
          {children}
        </main>
        <Footer />
        <Overlay />
        <XAxis />
        <YAxis />
        <PhoneYAxis />
        <AxisNav />
      </body>
    </html>
  )
}
