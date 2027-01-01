// Simplified flags, drawn for display at icon size. Inline SVGs are used because
// Windows doesn't render flag emoji.

export function ParaguayFlag() {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 30 18'
      className='h-[18px] w-[30px]'
      aria-hidden='true'
    >
      <path fill='#d52b1e' d='M0 0h30v6H0z' />
      <path fill='#fff' d='M0 6h30v6H0z' />
      <path fill='#0038a8' d='M0 12h30v6H0z' />
      {/* Coat of arms: wreath around a star */}
      <circle
        cx='15'
        cy='9'
        r='2.1'
        fill='none'
        stroke='#009b3a'
        strokeWidth='0.7'
      />
      <circle cx='15' cy='9' r='0.9' fill='#fedf00' />
    </svg>
  )
}

export function UsaFlag() {
  const stripe = 18 / 13
  const stars = [0, 1, 2, 3, 4].flatMap((row) =>
    Array.from({ length: row % 2 ? 3 : 4 }, (_, col) => ({
      x: 1.8 + col * 2.8 + (row % 2 ? 1.4 : 0),
      y: 1.4 + row * 1.7,
    })),
  )

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 30 18'
      className='h-[18px] w-[30px]'
      aria-hidden='true'
    >
      <path fill='#fff' d='M0 0h30v18H0z' />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect
          key={i}
          y={i * stripe}
          width='30'
          height={stripe}
          fill='#b31942'
        />
      ))}
      <rect width='12' height={7 * stripe} fill='#0a3161' />
      {stars.map(({ x, y }) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r='0.5' fill='#fff' />
      ))}
    </svg>
  )
}
