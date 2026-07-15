import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Live Work', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 860)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    const onResize = () => setIsMobile(window.innerWidth <= 860)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = links.find((l) => l.toLowerCase() === entry.target.id)
            if (match) setActive(match)
          }
        })
      },
      { threshold: 0.35 },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase())
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Scroll progress */}
      <div aria-hidden="true" style={{
        position: 'fixed', top: 0, left: 0, zIndex: 1001,
        height: '2px', width: `${progress}%`,
        background: 'linear-gradient(90deg,#3b82f6,#22d3ee,#a78bfa)',
        boxShadow: '0 0 8px rgba(59,130,246,0.7)',
        pointerEvents: 'none',
      }} />

      <nav aria-label="Primary" style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: isMobile ? '0 20px' : '0 60px', height: '70px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(5,7,15,0.9)' : 'rgba(5,7,15,0.55)',
        backdropFilter: 'blur(22px)',
        borderBottom: `1px solid ${scrolled ? 'rgba(96,165,250,0.16)' : 'rgba(255,255,255,0.05)'}`,
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}>
        <button
          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMenuOpen(false) }}
          aria-label="Back to top"
          style={{
            background: 'none', border: 'none', cursor: 'pointer', zIndex: 1001,
            fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.02em',
          }}
        >
          <span className="grad-text">RK</span>
          <span style={{ color: 'var(--cyan)' }}>.</span>
        </button>

        {!isMobile && (
          <div style={{ display: 'flex', gap: '34px', alignItems: 'center' }}>
            {links.map((l) => (
              <button key={l} onClick={() => scrollTo(l)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: active === l ? 'var(--sky)' : 'var(--ink-2)',
                fontSize: '14px', fontWeight: active === l ? 600 : 500,
                padding: '4px 0', position: 'relative',
                fontFamily: 'var(--font-body)', transition: 'color 0.2s',
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = active === l ? 'var(--sky)' : 'var(--ink-2)')}
              >
                {l}
                <span aria-hidden="true" style={{
                  position: 'absolute', bottom: '-3px', left: 0, right: 0, height: '2px', borderRadius: '1px',
                  background: 'linear-gradient(90deg,#3b82f6,#22d3ee)',
                  transform: active === l ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: 'left', transition: 'transform 0.3s ease',
                }} />
              </button>
            ))}
            <a href="mailto:kiranmailar3111@gmail.com" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '13px', borderRadius: '10px' }}>
              Hire me
            </a>
          </div>
        )}

        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              width: '40px', height: '40px', background: 'none', border: 'none',
              cursor: 'pointer', display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center', gap: '5px', zIndex: 1001,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} aria-hidden="true" style={{
                width: '22px', height: '2px', background: 'var(--ink)', borderRadius: '2px',
                transition: 'all 0.3s',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                  : i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        )}
      </nav>

      {isMobile && (
        <div role="dialog" aria-label="Navigation menu" style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(5,7,15,0.98)', backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '30px',
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? 'visible' : 'hidden',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-16px)',
          transition: 'all 0.35s ease',
        }}>
          {links.map((l, i) => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: active === l ? 'var(--sky)' : 'var(--ink)',
              fontSize: '26px', fontWeight: 600, fontFamily: 'var(--font-display)',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(10px)',
              transition: `all 0.4s ease ${i * 0.06}s`,
            }}>{l}</button>
          ))}
          <a href="mailto:kiranmailar3111@gmail.com" onClick={() => setMenuOpen(false)}
            className="btn btn-primary"
            style={{ marginTop: '10px', opacity: menuOpen ? 1 : 0, transition: 'all 0.4s ease 0.3s' }}>
            Hire me
          </a>
        </div>
      )}
    </>
  )
}
