import { useEffect, useRef } from 'react'

/** Soft spotlight that trails the cursor. Skipped on touch devices and
 *  for reduced-motion users. */
export default function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    const el = glowRef.current
    let tx = -400, ty = -400   // target
    let x = tx, y = ty         // rendered
    let animId

    const onMove = (e) => { tx = e.clientX; ty = e.clientY }

    const loop = () => {
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      el.style.transform = `translate(${x - 200}px, ${y - 200}px)`
      animId = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    loop()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: 'fixed', top: 0, left: 0, zIndex: 1,
        width: '400px', height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.09), rgba(167,139,250,0.05) 45%, transparent 70%)',
        pointerEvents: 'none',
        willChange: 'transform',
        transform: 'translate(-400px,-400px)',
      }}
    />
  )
}
