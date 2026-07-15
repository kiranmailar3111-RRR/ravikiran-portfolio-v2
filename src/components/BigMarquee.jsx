/**
 * Giant outlined editorial marquee. Usage:
 *   <BigMarquee items={['FULL STACK DEVELOPER', 'LARAVEL', 'REACT']} />
 */
export default function BigMarquee({ items, reverse = false }) {
  const row = items.map((t) => t).join('  ✦  ') + '  ✦  '
  return (
    <div className="big-marquee" aria-hidden="true">
      <div className={`big-marquee-track ${reverse ? 'reverse' : ''}`}>
        <span>{row}</span>
        <span>{row}</span>
      </div>
    </div>
  )
}