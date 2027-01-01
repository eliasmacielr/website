import Glyph from './Glyphs'

// The y axis below 1024px. It stays inside the page's left padding, so text
// never runs under it. YAxis draws the wide version.
export default function PhoneYAxis() {
  return (
    <div
      className='pointer-events-none fixed top-2 bottom-0 left-1.5 z-20 flex w-[15px] flex-col items-center text-red-600 lg:hidden dark:text-red-400'
      aria-hidden='true'
    >
      <Glyph name='y' className='h-[19px] w-3.5 shrink-0' />
      <Glyph name='arrowUp' className='mt-0.5 h-2.5 w-[13px] shrink-0' />
      <div className='draw-up -mt-px w-[3px] flex-1 origin-bottom bg-current' />
    </div>
  )
}
