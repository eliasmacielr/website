'use client'

export default function ThemeToggle({ label }: { label: string }) {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
      // Storage may be unavailable; the theme still applies to this page view
    }
  }

  // Both icons are always rendered and CSS picks one, so the server-rendered
  // markup matches the client whatever the active theme is.
  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className='absolute top-0 right-13 cursor-pointer p-3.5 text-gray-100 hover:bg-gray-100 hover:text-gray-900 lg:right-0'
    >
      {/* Moon */}
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth='1.5'
        stroke='currentColor'
        className='h-6 w-6 dark:hidden'
        aria-hidden='true'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z'
        />
      </svg>
      {/* Sun */}
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth='1.5'
        stroke='currentColor'
        className='hidden h-6 w-6 dark:block'
        aria-hidden='true'
      >
        <circle cx='12' cy='12' r='4' />
        <path
          strokeLinecap='round'
          d='M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4'
        />
      </svg>
    </button>
  )
}
