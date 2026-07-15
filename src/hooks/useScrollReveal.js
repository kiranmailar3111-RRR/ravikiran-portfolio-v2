import { useEffect, useRef, useState } from 'react'

/**
 * useScrollReveal — flips `visible` to true once the element scrolls
 * into view. Pair with the `.reveal` / `.in` classes in index.css:
 *
 *   const { ref, visible } = useScrollReveal()
 *   <section ref={ref} className={`reveal ${visible ? 'in' : ''}`}>
 *
 * Stagger children with the CSS var:  style={{ '--d': '0.15s' }}
 */
export default function useScrollReveal({ threshold = 0.12 } = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, visible }
}
