import { useRef } from 'react'

/**
 * Magnetic — children lean toward the cursor while hovered, spring back
 * on leave. No-ops for touch pointers and reduced motion.
 */
export default function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null)

  const canAnimate = () =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !window.matchMedia('(pointer: coarse)').matches

  const onMove = (e) => {
    if (!canAnimate()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
  }

  const onLeave = () => {
    const el = ref.current
    el.style.transform = 'translate(0,0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ display: 'inline-block', transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)', willChange: 'transform' }}
    >
      {children}
    </div>
  )
}
