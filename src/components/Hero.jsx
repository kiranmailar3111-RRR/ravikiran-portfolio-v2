import { useEffect, useRef, useState } from 'react'
import Magnetic from './Magnetic'

import {
  FaLaravel, FaReact, FaWordpress, FaNodeJs, FaPhp, FaGitAlt, FaShopify,
} from 'react-icons/fa'
import { SiMysql, SiTailwindcss, SiVite, SiJavascript, SiExpress, SiWoocommerce } from 'react-icons/si'

const roles = [
  'Full Stack Developer',
  'Laravel & Livewire Developer',
  'React.js Developer',
  'WordPress Developer',
  'AI Explorer',
]

const stats = [
  { num: 25, suffix: '+', label: 'Websites delivered' },
  { num: 5, suffix: '+', label: 'Web apps built' },
  { num: 2.5, suffix: ' yrs', label: 'Experience', decimals: 1 },
]

const marqueeTech = [
  { Icon: FaLaravel, name: 'Laravel', color: '#FF2D20' },
  { Icon: FaReact, name: 'React.js', color: '#61DAFB' },
  { Icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { Icon: FaPhp, name: 'PHP', color: '#777BB4' },
  { Icon: SiMysql, name: 'MySQL', color: '#4479A1' },
  { Icon: FaWordpress, name: 'WordPress', color: '#21759B' },
  { Icon: FaNodeJs, name: 'Node.js', color: '#3C873A' },
  { Icon: SiExpress, name: 'Express', color: '#e2e8f0' },
  { Icon: SiTailwindcss, name: 'Tailwind', color: '#38BDF8' },
  { Icon: SiVite, name: 'Vite', color: '#A78BFA' },
  { Icon: SiWoocommerce, name: 'WooCommerce', color: '#96588A' },
  { Icon: FaShopify, name: 'Shopify', color: '#95BF47' },
  { Icon: FaGitAlt, name: 'Git', color: '#F05032' },
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [counts, setCounts] = useState(stats.map(() => 0))
  const heroRef = useRef(null)

  /* Typewriter */
  useEffect(() => {
    const current = roles[roleIdx]
    let timeout
    if (!deleting) {
      timeout = displayed.length < current.length
        ? setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70)
        : setTimeout(() => setDeleting(true), 2200)
    } else if (displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38)
    } else {
      setDeleting(false)
      setRoleIdx((roleIdx + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  /* Count-up — one rAF loop, cancelled on unmount */
  useEffect(() => {
    let rafId
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const duration = 1800
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setCounts(stats.map((s) => {
          const v = eased * s.num
          return s.decimals ? v.toFixed(s.decimals) : Math.floor(v)
        }))
        if (p < 1) rafId = requestAnimationFrame(step)
      }
      rafId = requestAnimationFrame(step)
    }, { threshold: 0.3 })
    if (heroRef.current) obs.observe(heroRef.current)
    return () => { obs.disconnect(); cancelAnimationFrame(rafId) }
  }, [])

  return (
    <section id="hero" ref={heroRef} style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '130px 24px 40px', position: 'relative', zIndex: 1,
    }}>
     
      <div style={{ maxWidth: '960px', textAlign: 'center', width: '100%', position: 'relative' }}>

        {/* Terminal status line — the signature */}
        <div className="anim-down" style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          padding: '9px 20px', borderRadius: '100px',
          background: 'rgba(52,211,153,0.07)', border: '1px solid rgba(52,211,153,0.28)',
          fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--mint)',
          marginBottom: '14px',
        }}>
          <span aria-hidden="true" style={{
            width: '7px', height: '7px', borderRadius: '50%', background: '#10b981',
            color: '#10b981', animation: 'pulse-dot 2s ease-in-out infinite',
          }} />
          <span>status: <b style={{ fontWeight: 500 }}>available</b> · location: bengaluru</span>
        </div>

        <div className="anim-down" style={{ animationDelay: '0.1s', marginBottom: '36px' }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--ink-3)',
          }}>mode: remote · hybrid · on-site</span>
        </div>

        {/* Name */}
       <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(48px, 8vw, 92px)', fontWeight: 700,
          lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '14px',
        }}>
          <span className="name-reveal">
            {'Ravikiran'.split('').map((ch, i) => (
              <span key={i} style={{ '--i': i, color: 'var(--ink)' }}>{ch}</span>
            ))}
          </span>{' '}
          <span className="name-reveal">
            {'G Mailar'.split('').map((ch, i) => (
              <span key={i} className="grad-text" style={{ '--i': i + 10 }}>
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
        </h1>

        {/* Typewriter */}
        <div className="anim" style={{
          animationDelay: '0.35s',
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(16px, 2.6vw, 22px)', color: 'var(--ink-2)',
          height: '40px', marginBottom: '24px',
        }} aria-label={`Roles: ${roles.join(', ')}`}>
          <span aria-hidden="true" style={{ color: 'var(--ink-3)' }}>&gt; </span>
          <span style={{ color: 'var(--sky)', fontWeight: 500 }}>{displayed}</span>
          <span aria-hidden="true" style={{
            display: 'inline-block', width: '9px', height: '1.15em',
            background: 'var(--sky)', verticalAlign: 'text-bottom', marginLeft: '3px',
            animation: 'blink 1.05s step-end infinite',
          }} />
        </div>

       

        <p className="anim" style={{
          animationDelay: '0.5s',
          fontSize: '16px', color: 'var(--ink-2)', maxWidth: '560px',
          margin: '0 auto 40px', lineHeight: 1.8,
        }}>
          Full Stack Developer with 2.5 years building scalable web apps, SaaS products
          and AI-powered tools. Clean code, great UX, real-world results.
        </p>

        {/* CTAs */}
        <div className="anim hero-btns" style={{
          animationDelay: '0.6s',
          display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px',
        }}>
          <Magnetic>
            <a href="#projects" className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
              View my work →
            </a>
          </Magnetic>
          <Magnetic>
            <a href="/Ravikiran_FullStackDeveloper_Resume_Updated.pdf" download className="btn btn-ghost">
              Download CV
              <span style={{
                fontSize: '10px', padding: '2px 8px', borderRadius: '100px',
                background: 'rgba(52,211,153,0.15)', color: 'var(--mint)',
                border: '1px solid rgba(52,211,153,0.3)', fontWeight: 600,
              }}>2025</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn btn-ghost"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Contact me
            </a>
          </Magnetic>
        </div>

        {/* Stats */}
        <div className="anim hero-stats" style={{
          animationDelay: '0.75s',
          display: 'flex', gap: '52px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '56px',
        }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(30px, 4vw, 42px)', fontWeight: 700,
                background: 'linear-gradient(135deg, #fff, var(--sky))',
                WebkitBackgroundClip: 'text', backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                {counts[i]}{s.suffix}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: '4px', fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech marquee */}
      <div className="anim marquee" style={{ animationDelay: '0.9s', width: 'min(920px, 100%)', padding: '18px 0' }}>
        <div className="marquee-track">
          {[...marqueeTech, ...marqueeTech].map((t, i) => (
            <span key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: '9px',
              fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--ink-2)',
              whiteSpace: 'nowrap',
            }}>
              <t.Icon size={17} color={t.color} aria-hidden="true" />
              {t.name}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="anim" aria-hidden="true" style={{
        animationDelay: '1.4s',
        marginTop: '34px', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '8px', color: 'var(--ink-3)',
        fontFamily: 'var(--font-mono)', fontSize: '10.5px', letterSpacing: '0.15em',
      }}>
        <span>SCROLL</span>
        <div style={{
          width: '1px', height: '44px',
          background: 'linear-gradient(to bottom, var(--sky), transparent)',
          animation: 'scroll-line 2s ease-in-out infinite',
        }} />
      </div>
    </section>
  )
}
