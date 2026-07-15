import useScrollReveal from '../hooks/useScrollReveal'
import { FaWordpress, FaShopify, FaJoomla, FaCode, FaExternalLinkAlt, FaUsers } from 'react-icons/fa'

const sites = [
  {
    name: 'Global Workforce Management Forum',
    url: 'https://globalwfm.com',
    domain: 'globalwfm.com',
    Icon: FaWordpress, color: '#21759B',
    tech: 'WordPress + BuddyBoss',
    desc: 'Community platform for workforce professionals — serving 1000+ members.',
    badge: '1000+ members',
  },
  {
    name: 'Global HR Community',
    url: 'https://globalhrcommunity.com',
    domain: 'globalhrcommunity.com',
    Icon: FaWordpress, color: '#21759B',
    tech: 'WordPress + BuddyBoss',
    desc: 'Social community for HR leaders with events and member networking.',
    badge: '1000+ members',
  },
  {
    name: 'Pinnacle Hospitals',
    url: 'https://pinnaclehospitals.in',
    domain: 'pinnaclehospitals.in',
    Icon: FaCode, color: '#34d399',
    tech: 'Custom HTML',
    desc: 'Hospital website with online appointment booking.',
    badge: 'healthcare',
  },
  {
    name: 'Gardenwaala',
    url: 'https://gardenwaala.in',
    domain: 'gardenwaala.in',
    Icon: FaShopify, color: '#95BF47',
    tech: 'Shopify',
    desc: 'E-commerce store with full product catalog, wishlist and accounts.',
    badge: 'e-commerce',
  },
  {
    name: 'Amara Soundarya Foundation',
    url: 'https://amarasoundarya.org',
    domain: 'amarasoundarya.org',
    Icon: FaJoomla, color: '#5091CD',
    tech: 'Joomla',
    desc: 'Content-rich nonprofit & special-education website.',
    badge: 'nonprofit',
  },
  {
    name: 'Genex Utility',
    url: 'https://genexutility.com',
    domain: 'genexutility.com',
    Icon: FaWordpress, color: '#a78bfa',
    tech: 'WordPress + Elementor',
    desc: 'Business site for water-treatment & smart-utility services.',
    badge: 'business',
  },
]

export default function LiveSites() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="livesites" className="section" ref={ref} style={{
      background: 'linear-gradient(180deg, transparent, rgba(10,15,30,0.3), transparent)',
    }}>
      <div className="section-inner">
        <div className={`reveal ${visible ? 'in' : ''}`} style={{ marginBottom: '18px' }}>
          <div className="eyebrow"><b>//</b> live_client_work</div>
          <h2 className="section-title">
            Shipped &amp; <span className="grad-text">live right now</span>
          </h2>
          {visible && <div className="title-rule" style={{ marginBottom: '18px' }} />}
          <p style={{ color: 'var(--ink-2)', fontSize: '15px', maxWidth: '600px', lineHeight: 1.8, marginBottom: '42px' }}>
            A selection from <b style={{ color: 'var(--ink)' }}>25+ live websites</b> delivered for clients —
            community platforms, healthcare, e-commerce and business. Every link below is in production today.
          </p>
        </div>

        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {sites.map((s, i) => (
            <a
              key={s.domain}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`card reveal ${visible ? 'in' : ''}`}
              style={{
                '--d': `${i * 0.08}s`,
                padding: '26px', textDecoration: 'none', color: 'inherit',
                display: 'flex', flexDirection: 'column', gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '46px', height: '46px', borderRadius: '13px',
                  background: s.color + '15', border: `1px solid ${s.color}35`,
                }}>
                  <s.Icon size={21} color={s.color} aria-hidden="true" />
                </span>
                <span className="chip" style={{
                  fontFamily: 'var(--font-mono)', fontSize: '10.5px',
                  background: s.color + '12', borderColor: s.color + '30', color: s.color,
                }}>
                  {s.badge === '1000+ members' && <FaUsers size={10} aria-hidden="true" />}
                  {s.badge}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--ink)', marginBottom: '4px', lineHeight: 1.35 }}>
                  {s.name}
                </h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: s.color }}>
                  {s.domain}
                </div>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--ink-2)', lineHeight: 1.7, flex: 1 }}>
                {s.desc}
              </p>

              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                paddingTop: '14px', borderTop: '1px solid var(--line)',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>
                  {s.tech}
                </span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  fontSize: '12px', fontWeight: 600, color: s.color,
                }}>
                  Visit site <FaExternalLinkAlt size={10} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}