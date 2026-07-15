import { useRef } from 'react'

/* ---------- One CSS 3D cube ---------- */
function Cube({ size = 34, color = '#3b82f6', style = {}, spin = '16s', bob = '6s' }) {
  const h = size / 2
  const faces = [
    `rotateY(0deg) translateZ(${h}px)`,
    `rotateY(90deg) translateZ(${h}px)`,
    `rotateY(180deg) translateZ(${h}px)`,
    `rotateY(-90deg) translateZ(${h}px)`,
    `rotateX(90deg) translateZ(${h}px)`,
    `rotateX(-90deg) translateZ(${h}px)`,
  ]
  return (
    <div
      className="cube3d"
      style={{ width: size, height: size, '--spin': spin, '--bob': bob, ...style }}
      aria-hidden="true"
    >
      {faces.map((t, i) => (
        <div key={i} className="cube-face" style={{ transform: t, '--face': color, '--c': color + '66' }} />
      ))}
    </div>
  )
}

/* ---------- Field of floating cubes (hero backdrop) ---------- */
export function CubeField() {
  return (
    <div className="cube-field" aria-hidden="true">
      <Cube size={38} color="#3b82f6" spin="18s" bob="7s" style={{ top: '18%', left: '7%' }} />
      <Cube size={22} color="#a78bfa" spin="13s" bob="5s" style={{ top: '30%', right: '9%' }} />
      <Cube size={16} color="#22d3ee" spin="10s" bob="6s" style={{ top: '62%', left: '13%' }} />
      <Cube size={28} color="#a78bfa" spin="22s" bob="8s" style={{ top: '70%', right: '14%' }} />
      <Cube size={13} color="#34d399" spin="9s" bob="4.5s" style={{ top: '12%', right: '26%' }} />
    </div>
  )
}

/* ---------- Generic 3D tilt wrapper ---------- */
export function Tilt({ children, max = 8, className = '', style = {} }) {
  const ref = useRef(null)

  const ok = () =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !window.matchMedia('(pointer: coarse)').matches

  const onMove = (e) => {
    if (!ok()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-4px)`
  }
  const onLeave = () => { ref.current.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)' }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
        willChange: 'transform',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
