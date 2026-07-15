import { useEffect, useRef } from 'react'

/**
 * Constellation background.
 * - devicePixelRatio-aware (crisp on retina)
 * - no shadowBlur (glow faked with radial gradients — far cheaper)
 * - static grid pre-rendered to an offscreen canvas once per resize
 * - pauses when the tab is hidden
 * - fewer particles on small screens
 * - fully disabled for prefers-reduced-motion users (aurora CSS remains)
 */
export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let W, H, grid, particles, stars, animId
    let running = true
    const mouse = { x: -9999, y: -9999 }

    const isMobile = () => window.innerWidth < 768

    function buildGrid() {
      grid = document.createElement('canvas')
      grid.width = W * dpr
      grid.height = H * dpr
      const g = grid.getContext('2d')
      g.scale(dpr, dpr)
      g.strokeStyle = 'rgba(96,165,250,0.045)'
      g.lineWidth = 1
      for (let x = 0; x < W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke() }
      for (let y = 0; y < H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke() }
    }

    function buildParticles() {
      const count = isMobile() ? 42 : 90
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        hue: Math.random() > 0.5 ? '96,165,250' : '167,139,250',
        pulse: Math.random() * Math.PI * 2,
      }))
    }

    function resize() {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildGrid()
      buildParticles()
    }

    stars = []
    let starClock = 0

    function draw() {
      if (!running) return
      ctx.clearRect(0, 0, W, H)

      // static grid (one blit)
      ctx.drawImage(grid, 0, 0, W, H)

      const linkDist = isMobile() ? 100 : 130
      const t = performance.now() * 0.001

      // particles + connective lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx; p.y += p.vy
        if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10
        if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10

        // gentle repel from cursor
        const dxm = p.x - mouse.x, dym = p.y - mouse.y
        const dm2 = dxm * dxm + dym * dym
        if (dm2 < 14400) { p.x += dxm * 0.008; p.y += dym * 0.008 }

        const a = 0.35 + Math.sin(t * 1.6 + p.pulse) * 0.2
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue},${a})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x, dy = p.y - q.y
          const d2 = dx * dx + dy * dy
          if (d2 < linkDist * linkDist) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.14
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(96,165,250,${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // occasional shooting star
      starClock++
      if (starClock > 260 && Math.random() < 0.02) {
        starClock = 0
        stars.push({
          x: Math.random() * W * 0.7 + W * 0.15,
          y: Math.random() * H * 0.25,
          vx: (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 4 + 5),
          vy: Math.random() * 2.5 + 3.5,
          life: 1,
        })
      }
      for (let s = stars.length - 1; s >= 0; s--) {
        const st = stars[s]
        st.x += st.vx; st.y += st.vy; st.life -= 0.018
        if (st.life <= 0) { stars.splice(s, 1); continue }
        const len = 70
        const gradS = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * (len / 8), st.y - st.vy * (len / 8))
        gradS.addColorStop(0, `rgba(255,255,255,${st.life * 0.9})`)
        gradS.addColorStop(1, 'rgba(96,165,250,0)')
        ctx.beginPath()
        ctx.moveTo(st.x, st.y)
        ctx.lineTo(st.x - st.vx * (len / 8), st.y - st.vy * (len / 8))
        ctx.strokeStyle = gradS
        ctx.lineWidth = 1.6
        ctx.stroke()
      }

      animId = requestAnimationFrame(draw)
    }

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onVisibility = () => {
      running = document.visibilityState === 'visible'
      if (running) draw()
      else cancelAnimationFrame(animId)
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      />
    </>
  )
}
