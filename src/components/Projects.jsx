import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { FaFileInvoiceDollar, FaLayerGroup, FaRobot, FaWordpress } from 'react-icons/fa'

const projects = [
  {
    Icon: FaFileInvoiceDollar, badge: 'Featured SaaS',
    title: 'BillStack — GST inventory billing SaaS',
    desc: 'Full-stack SaaS for businesses to manage products, customers, GST invoices, stock and analytics. Atomic invoice engine with PDF export.',
    tech: ['React.js', 'Laravel REST API', 'Sanctum Auth', 'MySQL', 'Tailwind CSS', 'Recharts', 'jsPDF', 'Vite'],
    github: 'https://github.com/kiranmailar3111-RRR',
    color: '#60a5fa',
    highlights: ['Role-based dashboards', 'GST invoice engine', 'PDF export', 'Stock management', 'Live analytics'],
  },
  {
    Icon: FaLayerGroup, badge: 'Laravel · Livewire',
    title: 'Multi-website dynamic CMS builder',
    desc: 'Multi-tenant platform to create and manage multiple websites — drag-and-drop sections, SEO settings, role-based access from one admin panel.',
    tech: ['Laravel', 'Livewire', 'PHP', 'MySQL', 'SortableJS', 'Spatie Permission', 'Tailwind CSS'],
    github: 'https://github.com/kiranmailar3111-RRR',
    color: '#a78bfa',
    highlights: ['Multi-tenant', 'Drag & drop', 'SEO management', 'Role-based access'],
  },
  {
    Icon: FaRobot, badge: 'AI project',
    title: 'BotPilot — AI chatbot builder',
    desc: 'AI chatbot platform integrating LLaMA 3 via Groq API. Create, customise and embed chatbots on any website with a JS widget.',
    tech: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'Groq AI', 'LLaMA 3', 'JWT', 'REST API'],
    github: 'https://github.com/kiranmailar3111-RRR',
    color: '#22d3ee',
    highlights: ['Groq AI / LLaMA 3', 'Embeddable widget', 'JWT auth', 'Analytics'],
  },
  {
    Icon: FaWordpress, badge: 'Client work · Production',
    title: '25+ WordPress websites',
    desc: 'Delivered 25+ production WordPress websites — community portals, professional associations, e-commerce and businesses, with full SEO.',
    tech: ['WordPress', 'Elementor', 'WooCommerce', 'Hostinger', 'cPanel', 'Yoast SEO', 'PHP'],
    color: '#34d399',
    highlights: ['Community portals', 'E-commerce', 'SEO optimised', 'Mobile-first'],
  },
]

function FlipCard({ p, i, visible }) {
  const [flipped, setFlipped] = useState(false)
  const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  return (
    <div
      className={`reveal ${visible ? 'in' : ''}`}
      style={{ '--d': `${i * 0.1}s`, perspective: '1400px', minHeight: '380px' }}
      onMouseEnter={() => !coarse && setFlipped(true)}
      onMouseLeave={() => !coarse && setFlipped(false)}
      onClick={() => coarse && setFlipped((f) => !f)}
    >
      <div style={{
        position: 'relative', width: '100%', height: '100%', minHeight: '380px',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.7s cubic-bezier(0.4,0.2,0.2,1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>

        {/* FRONT */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          padding: '32px', borderRadius: '24px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)', overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', top: 0, left: '15%', right: '15%', height: '1px',
            background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
          }} />

          <div style={{
            width: '58px', height: '58px', borderRadius: '17px',
            background: `linear-gradient(135deg, ${p.color}28, ${p.color}0c)`,
            border: `1px solid ${p.color}45`,
            boxShadow: `0 0 28px ${p.color}30, inset 0 0 18px ${p.color}12`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '18px', animation: 'float-y 4s ease-in-out infinite',
            animationDelay: `${i * 0.5}s`,
          }}>
            <p.Icon size={26} color={p.color} aria-hidden="true" />
          </div>

          <div style={{
            display: 'inline-block', padding: '4px 12px', borderRadius: '100px',
            fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 500, letterSpacing: '0.06em',
            background: p.color + '18', color: p.color, textTransform: 'uppercase', marginBottom: '14px',
          }}>{p.badge}</div>

          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px', color: 'var(--ink)', lineHeight: 1.35 }}>
            {p.title}
          </h3>
          <p style={{ fontSize: '13.5px', color: 'var(--ink-2)', lineHeight: 1.75 }}>
            {p.desc}
          </p>

          <div style={{
            position: 'absolute', bottom: '20px', right: '24px',
            fontFamily: 'var(--font-mono)', fontSize: '11px', color: p.color + '99',
          }}>
            {coarse ? 'tap to flip ↻' : 'hover to flip ↻'}
          </div>
        </div>

        {/* BACK */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          padding: '28px', borderRadius: '24px',
          background: `linear-gradient(135deg, ${p.color}18, ${p.color}08)`,
          border: `1px solid ${p.color}44`,
          backdropFilter: 'blur(16px)',
          display: 'flex', flexDirection: 'column',
          boxShadow: `0 30px 80px ${p.color}22`,
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 500,
            color: p.color, marginBottom: '13px', letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>// tech_stack</div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
            {p.tech.map((t) => (
              <span key={t} style={{
                padding: '5px 11px', borderRadius: '8px', fontSize: '11px', fontWeight: 500,
                background: p.color + '20', border: `1px solid ${p.color}40`, color: p.color,
              }}>{t}</span>
            ))}
          </div>

          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 500,
            color: 'var(--ink-2)', marginBottom: '10px', letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>// highlights</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', flex: 1, alignContent: 'flex-start' }}>
            {p.highlights.map((h) => (
              <span key={h} style={{
                padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 500,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                color: '#cbd5e1', height: 'fit-content',
              }}>✓ {h}</span>
            ))}
          </div>

          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                marginTop: '20px', padding: '13px 0', borderRadius: '12px',
                background: p.color, color: '#04101f',
                fontSize: '13px', fontWeight: 700, textAlign: 'center',
                textDecoration: 'none', display: 'block',
                boxShadow: `0 8px 24px ${p.color}50`,
                transition: 'transform 0.2s, filter 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.filter = 'brightness(1.1)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'none' }}
            >
              View on GitHub ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, visible } = useScrollReveal({ threshold: 0.05 })

  return (
    <section id="projects" className="section" ref={ref} style={{
      background: 'linear-gradient(180deg, transparent, rgba(10,15,30,0.3), transparent)',
    }}>
      <div className="section-inner">
        <div className={`reveal ${visible ? 'in' : ''}`} style={{ marginBottom: '60px' }}>
          <div className="eyebrow"><b>//</b> selected_projects</div>
          <h2 className="section-title">
            Things I've <span className="grad-text">built</span>
          </h2>
          {visible && <div className="title-rule" />}
        </div>

        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
          {projects.map((p, i) => (
            <FlipCard key={p.title} p={p} i={i} visible={visible} />
          ))}
        </div>

        <div className={`reveal ${visible ? 'in' : ''}`} style={{ '--d': '0.5s', textAlign: 'center', marginTop: '48px' }}>
          <a href="https://github.com/kiranmailar3111-RRR" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            More on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  )
}
