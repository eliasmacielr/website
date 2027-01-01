// Switches the theme and remembers the choice. The script in app/layout.tsx
// reads it back before first paint.
export function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  } catch {
    // Storage may be unavailable; the theme still applies to this page view
  }
}
