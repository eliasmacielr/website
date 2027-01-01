import type { Metadata } from 'next'
import React from 'react'

import './globals.css'

import Header from '../components/Header'
import Footer from '../components/Footer'
import XAxis from '../components/XAxis'
import YAxis from '../components/YAxis'
import Overlay from '../components/Overlay'

import 'computer-modern/index.css'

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
  maximumScale: 1,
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
    <html lang='en' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        <div className='mx-auto w-full max-w-screen-xl py-16 lg:px-8'>
          {children}
        </div>
        <Footer />
        <Overlay />
        <XAxis />
        <YAxis />
      </body>
    </html>
  )
}
