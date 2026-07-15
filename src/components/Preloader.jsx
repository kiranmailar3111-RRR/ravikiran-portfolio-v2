import { useEffect, useState } from 'react'

const LINES = [
  '> initializing ravikiran.dev',
  '> loading stack: laravel · react · wordpress',
  '> status: available_immediately ✓',
]

export default function Preloader({ onDone }) {
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    // Reduced motion or repeat visit this session → skip instantly
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || sessionStorage.getItem('booted')) { onDone(); return }

    const timers = []
    LINES.forEach((line, i) => {
      timers.push(setTimeout(() => setLines((p) => [...p, line]), 250 + i * 420))
    })

    // progress bar
    const start = performance.now()
    const DURATION = 1700
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1)
      setProgress(Math.floor(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setExiting(true)
        timers.push(setTimeout(() => {
          sessionStorage.setItem('booted', '1')
          onDone()
        }, 550))
      }
    }
    raf = requestAnimationFrame(tick)

    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf) }
  }, [onDone])

  const skip = () => { setExiting(true); setTimeout(onDone, 300) }

  return (
    <div className={`boot ${exiting ? 'boot-exit' : ''}`} onClick={skip} role="status" aria-label="Loading">
      <div className="boot-window">
        <div className="boot-bar">
          <span className="boot-dot" style={{ background: '#ff5f57' }} />
          <span className="boot-dot" style={{ background: '#febc2e' }} />
          <span className="boot-dot" style={{ background: '#28c840' }} />
          <span className="boot-title">ravikiran@portfolio: ~</span>
        </div>
        <div className="boot-body">
          {lines.map((l) => (
            <div key={l} className="boot-line">{l}</div>
          ))}
          <div className="boot-progress">
            <div className="boot-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="boot-pct">{progress}%</div>
        </div>
      </div>
      <div className="boot-skip">click anywhere to skip</div>
    </div>
  )
}