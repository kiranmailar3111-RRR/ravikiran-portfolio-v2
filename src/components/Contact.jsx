import useScrollReveal from '../hooks/useScrollReveal'
import Magnetic from './Magnetic'
import { FaLinkedin, FaGithub, FaPhoneAlt } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

const links = [
  { Icon: MdEmail, label: 'Email', value: 'kiranmailar3111@gmail.com', href: 'mailto:kiranmailar3111@gmail.com', color: '#60a5fa' },
  { Icon: FaLinkedin, label: 'LinkedIn', value: 'ravi-kiran-1a7010247', href: 'https://linkedin.com/in/ravi-kiran-1a7010247', color: '#0a8bd0' },
  { Icon: FaGithub, label: 'GitHub', value: 'kiranmailar3111-RRR', href: 'https://github.com/kiranmailar3111-RRR', color: '#e6edf3' },
  { Icon: FaPhoneAlt, label: 'Phone', value: '+91 97433 30294', href: 'tel:+919743330294', color: '#34d399' },
]

export default function Contact() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="contact" className="section" ref={ref} style={{ maxWidth: '940px', margin: '0 auto' }}>
      <div className={`card reveal ${visible ? 'in' : ''}`} style={{
        padding: 'clamp(40px, 7vw, 72px) clamp(24px, 6vw, 60px)',
        borderRadius: '28px', textAlign: 'center', overflow: 'hidden',
      }}>
        {/* Glow accents */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px',
          background: 'linear-gradient(90deg, transparent, #3b82f6, #a78bfa, transparent)',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-70px', right: '-70px', width: '220px', height: '220px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.1), transparent)',
          pointerEvents: 'none',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: '-70px', left: '-70px', width: '220px', height: '220px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent)',
          pointerEvents: 'none',
        }} />

        <div className="eyebrow" style={{ textAlign: 'center' }}><b>//</b> get_in_touch</div>
        <h2 className="section-title" style={{ marginBottom: '18px' }}>
          Let's work <span className="grad-text">together</span>
        </h2>
        <p style={{
          fontSize: '16px', color: 'var(--ink-2)', lineHeight: 1.8,
          maxWidth: '520px', margin: '0 auto 48px',
        }}>
          I'm currently open to new opportunities. Whether you have a project,
          a role to discuss, or just want to connect — my inbox is always open.
        </p>

        <div className="contact-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px',
          maxWidth: '620px', margin: '0 auto 40px',
        }}>
          {links.map((l, i) => (
            <a key={l.label} href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`reveal ${visible ? 'in' : ''}`}
              style={{
                '--d': `${0.15 + i * 0.08}s`,
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '18px 22px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--line)',
                color: 'var(--ink-2)', textDecoration: 'none',
                transition: 'all 0.3s ease', textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = l.color + '55'
                e.currentTarget.style.background = l.color + '10'
                e.currentTarget.style.color = 'var(--ink)'
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = `0 12px 40px ${l.color}20`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--line)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                e.currentTarget.style.color = 'var(--ink-2)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '42px', height: '42px', flexShrink: 0, borderRadius: '11px',
                background: l.color + '15',
              }}>
                <l.Icon size={19} color={l.color} aria-hidden="true" />
              </span>
              <span>
                <span style={{
                  display: 'block', fontFamily: 'var(--font-mono)', fontSize: '10.5px',
                  letterSpacing: '0.08em', color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: '2px',
                }}>{l.label}</span>
                <span style={{ display: 'block', fontSize: '13px', fontWeight: 500 }}>{l.value}</span>
              </span>
            </a>
          ))}
        </div>

        <Magnetic>
          <a href="mailto:kiranmailar3111@gmail.com" className="btn btn-primary" style={{ marginBottom: '28px' }}>
            Say hello →
          </a>
        </Magnetic>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--mint)',
        }}>
          <span aria-hidden="true" style={{
            width: '6px', height: '6px', borderRadius: '50%', background: '#10b981',
            color: '#10b981', animation: 'pulse-dot 2s infinite',
          }} />
          available for new opportunities · bengaluru, india
        </div>
      </div>
    </section>
  )
}
