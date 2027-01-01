// Black cover that shrinks away from the origin while the wide axes draw.
// Hidden with visibility, like the axes: display: none would replay the intro
// each time the window is resized past 1024px.
export default function Overlay() {
  return (
    <div className='invisible motion-safe:lg:visible' aria-hidden='true'>
      <div className='overlay-x fixed top-0 right-0 h-full w-[calc(100vw-100px)] origin-right bg-black' />
      <div className='overlay-y fixed top-0 right-0 h-[calc(100vh-100px)] w-full origin-top bg-black' />
    </div>
  )
}
