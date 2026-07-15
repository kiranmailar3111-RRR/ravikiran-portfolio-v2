import useScrollReveal from '../hooks/useScrollReveal'
import { MdBusinessCenter, MdLocationOn } from 'react-icons/md'
import { FaLaravel, FaWordpress } from 'react-icons/fa'
import { SiLivewire } from 'react-icons/si'

const jobs = [
  {
    role: 'Full Stack Developer — Laravel & Livewire',
    company: 'Angika Technologies Pvt Ltd',
    location: 'Bengaluru, Karnataka',
    period: 'Feb 2024 — Present',
    color: '#60a5fa',
    icons: [{ Icon: FaLaravel, c: '#FF2D20' }],
    bullets: [
      'Engineered a School Management ERP with Laravel Livewire — attendance, fees and marks cards for 500+ students.',
      'Architected role-based access (Super Admin, Teacher, Student) with Spatie Permissions.',
      'Built automated attendance tracking, saving ~3 hrs/week of manual admin work.',
      'Developed one-click PDF report card generation with Laravel DomPDF.',
      'Improved MySQL performance with Livewire lazy loading and query indexing.',
    ],
    tags: ['Laravel', 'Livewire', 'PHP', 'MySQL', 'Spatie', 'DomPDF'],
  },
  {
    role: 'WordPress Developer — Client Websites',
    company: 'Angika Technologies Pvt Ltd',
    location: 'Bengaluru, Karnataka',
    period: 'Feb 2024 — Present',
    color: '#a78bfa',
    icons: [{ Icon: FaWordpress, c: '#21759B' }],
    bullets: [
      'Produced and launched 25+ WordPress websites — community portals, e-commerce and business sites.',
      'Crafted responsive mobile-first layouts using Elementor, WPBakery and custom Gutenberg blocks.',
      'Managed Hostinger and cPanel deployments — SSL, domain setup, security hardening.',
      'Handled full on-page SEO with Yoast — sites ranking from day one.',
    ],
    tags: ['WordPress', 'Elementor', 'WooCommerce', 'cPanel', 'Yoast SEO'],
  },
]

export default function Experience() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="section-inner">
        <div className={`reveal ${visible ? 'in' : ''}`} style={{ marginBottom: '60px' }}>
          <div className="eyebrow"><b>//</b> work_experience</div>
          <h2 className="section-title">
            Where I've <span className="grad-text">worked</span>
          </h2>
          {visible && <div className="title-rule" />}
        </div>

        <div style={{ position: 'relative', paddingLeft: '36px' }}>
          {/* Timeline spine */}
          <div aria-hidden="true" style={{
            position: 'absolute', left: '7px', top: '6px', bottom: '6px', width: '2px',
            background: 'linear-gradient(180deg, #3b82f6, #a78bfa, transparent)',
            transformOrigin: 'top',
            transform: visible ? 'scaleY(1)' : 'scaleY(0)',
            transition: 'transform 1.4s cubic-bezier(0.22,1,0.36,1) 0.2s',
          }} />

          <div style={{ display: 'grid', gap: '28px' }}>
            {jobs.map((j, i) => (
              <article key={j.role} className={`card reveal ${visible ? 'in' : ''}`} style={{
                '--d': `${0.25 + i * 0.18}s`, padding: '30px 32px', position: 'relative',
              }}>
                {/* Node */}
                <span aria-hidden="true" style={{
                  position: 'absolute', left: '-36px', top: '36px',
                  width: '16px', height: '16px', borderRadius: '50%',
                  background: 'var(--bg)', border: `3px solid ${j.color}`,
                  boxShadow: `0 0 14px ${j.color}80`,
                }} />

                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  gap: '14px', flexWrap: 'wrap', marginBottom: '10px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {j.icons.map(({ Icon, c }, k) => (
                        <span key={k} style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          width: '46px', height: '46px', borderRadius: '13px',
                          background: c + '15', border: `1px solid ${c}35`,
                          boxShadow: `0 0 22px ${c}25`,
                          animation: 'float-y 4s ease-in-out infinite',
                          animationDelay: `${k * 0.4}s`,
                        }}>
                          <Icon size={22} color={c} aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                    <h3 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--ink)' }}>{j.role}</h3>
                  </div>
                  <span className="chip" style={{
                    fontFamily: 'var(--font-mono)', fontSize: '11.5px', whiteSpace: 'nowrap',
                    background: j.color + '15', borderColor: j.color + '38', color: j.color,
                  }}>{j.period}</span>
                </div>

                <div style={{
                  display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap',
                  fontSize: '14px', fontWeight: 600, color: j.color, marginBottom: '18px',
                }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <MdBusinessCenter size={15} aria-hidden="true" /> {j.company}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--ink-3)' }}>
                    <MdLocationOn size={15} aria-hidden="true" /> {j.location}
                  </span>
                </div>

                <ul style={{ listStyle: 'none', display: 'grid', gap: '9px', marginBottom: '20px' }}>
                  {j.bullets.map((b) => (
                    <li key={b} style={{
                      fontSize: '14px', color: 'var(--ink-2)', lineHeight: 1.7,
                      paddingLeft: '20px', position: 'relative',
                    }}>
                      <span aria-hidden="true" style={{ position: 'absolute', left: 0, color: j.color }}>▹</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {j.tags.map((t) => (
                    <span key={t} className="chip" style={{
                      fontFamily: 'var(--font-mono)', fontSize: '11px',
                      background: 'rgba(255,255,255,0.04)', borderColor: 'var(--line)', color: 'var(--ink-2)',
                    }}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
