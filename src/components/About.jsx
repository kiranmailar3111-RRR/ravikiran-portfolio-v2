import useScrollReveal from '../hooks/useScrollReveal'
import myPhoto from '../assets/ravikiran-photo.jpg'
import {
  FaLaravel, FaReact, FaWordpress, FaNodeJs, FaPhp, FaRocket, FaGlobe, FaRobot,
} from 'react-icons/fa'
import { SiMysql, SiTailwindcss } from 'react-icons/si'

const stack = [
  { name: 'Laravel', Icon: FaLaravel, color: '#FF2D20' },
  { name: 'React.js', Icon: FaReact, color: '#61DAFB' },
  { name: 'WordPress', Icon: FaWordpress, color: '#21759B' },
  { name: 'Node.js', Icon: FaNodeJs, color: '#3C873A' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
  { name: 'PHP', Icon: FaPhp, color: '#777BB4' },
]

const cards = [
  { Icon: FaRocket, color: 'var(--sky)', title: 'Full stack development', desc: 'End-to-end product work — from database schema to a polished React.js frontend on Laravel backends.' },
  { Icon: FaGlobe, color: 'var(--mint)', title: 'WordPress & CMS', desc: '25+ production websites for community portals, e-commerce and businesses, with full SEO and cPanel deployment.' },
  { Icon: FaRobot, color: 'var(--violet)', title: 'AI integration', desc: "Integrated Groq's LLaMA 3 model into BotPilot — a real-time chatbot builder platform with an embeddable widget." },
]

/* Icons orbiting the photo: inner ring (3 planets) + outer ring (3, reverse) */
const innerOrbit = [
  { Icon: FaLaravel, c: '#FF2D20', a: 0 },
  { Icon: FaReact, c: '#61DAFB', a: 120 },
  { Icon: FaWordpress, c: '#21759B', a: 240 },
]
const outerOrbit = [
  { Icon: SiMysql, c: '#4479A1', a: 60 },
  { Icon: FaNodeJs, c: '#3C873A', a: 180 },
  { Icon: SiTailwindcss, c: '#38BDF8', a: 300 },
]

function PhotoOrbit() {
  return (
    <div className="orbit-stage">
      {/* 3D gyro rings behind, for depth */}
      <div className="gyro" aria-hidden="true">
        <div className="gyro-ring r1" />
        <div className="gyro-ring r2" />
      </div>

      {/* Visible orbit paths */}
      <div className="orbit-path inner" aria-hidden="true" />
      <div className="orbit-path outer" aria-hidden="true" />

      {/* Medium circular photo with travelling light border */}
      <div className="photo-core">
        <div className="photo-glow" aria-hidden="true" />
        <div className="photo-ring" aria-hidden="true" />
        <img src={myPhoto} alt="Ravikiran G Mailar" />
      </div>

      {/* Orbiting tech planets — inner ring */}
      <div className="rotor inner-rotor" aria-hidden="true">
        {innerOrbit.map(({ Icon, c, a }) => (
          <div key={a} className="sat" style={{ '--a': `${a}deg`, '--r': 'var(--r-in)' }}>
            <div className="sat-icon inner-counter" style={{ '--c': c }}>
              <Icon size={20} color={c} />
            </div>
          </div>
        ))}
      </div>

      {/* Outer ring, reverse direction */}
      <div className="rotor outer-rotor" aria-hidden="true">
        {outerOrbit.map(({ Icon, c, a }) => (
          <div key={a} className="sat" style={{ '--a': `${a}deg`, '--r': 'var(--r-out)' }}>
            <div className="sat-icon outer-counter" style={{ '--c': c }}>
              <Icon size={18} color={c} />
            </div>
          </div>
        ))}
      </div>

      {/* Caption under the photo */}
      <div className="orbit-caption">
        <span style={{ color: 'var(--mint)' }}>~/bengaluru</span> · angika technologies
      </div>
    </div>
  )
}

export default function About() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="about" className="section" ref={ref}>
      <div className="section-inner about-grid" style={{
        display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '80px', alignItems: 'center',
      }}>
        {/* Text */}
        <div className={`reveal ${visible ? 'in' : ''}`}>
          <div className="eyebrow"><b>//</b> about_me</div>
          <h2 className="section-title">
            Crafting digital<br />
            <span className="grad-text">experiences</span> with purpose
          </h2>
          {visible && <div className="title-rule" style={{ marginBottom: '34px' }} />}

          <p style={{ color: 'var(--ink-2)', fontSize: '15px', lineHeight: 1.85, marginBottom: '18px' }}>
            I'm <b style={{ color: 'var(--ink)' }}>Ravikiran G Mailar</b>, a Full Stack Developer with{' '}
            <b style={{ color: 'var(--sky)' }}>2.5 years</b> of experience building production-grade web
            applications, SaaS platforms and client websites at{' '}
            <b style={{ color: 'var(--ink)' }}>Angika Technologies, Bengaluru</b>.
          </p>
          <p style={{ color: 'var(--ink-2)', fontSize: '15px', lineHeight: 1.85, marginBottom: '30px' }}>
            I've delivered a <b style={{ color: 'var(--ink)' }}>School Management ERP</b> for 500+ students,{' '}
            <b style={{ color: 'var(--ink)' }}>25+ WordPress websites</b>, and independently built{' '}
            <b style={{ color: 'var(--ink)' }}>BillStack</b>, a GST billing SaaS. Recently I've been exploring
            AI integrations with LLaMA 3 and the Groq API.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {stack.map((s, i) => (
              <span key={s.name} className={`chip reveal ${visible ? 'in' : ''}`} style={{
                '--d': `${0.15 + i * 0.06}s`,
                borderColor: s.color + '35', background: s.color + '10', color: 'var(--ink-2)',
              }}>
                <s.Icon size={14} color={s.color} aria-hidden="true" /> {s.name}
              </span>
            ))}
          </div>

          <div style={{ display: 'grid', gap: '14px', marginTop: '34px' }}>
            {cards.map((c, i) => (
              <div key={c.title} className={`card reveal ${visible ? 'in' : ''}`} style={{
                '--d': `${0.2 + i * 0.1}s`,
                display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '20px 22px',
              }}>
                <span style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  width: '42px', height: '42px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line)',
                }}>
                  <c.Icon size={18} style={{ color: c.color }} aria-hidden="true" />
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '4px' }}>{c.title}</div>
                  <div style={{ fontSize: '13.5px', color: 'var(--ink-2)', lineHeight: 1.7 }}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo with orbiting tech planets */}
        <div className={`reveal ${visible ? 'in' : ''}`} style={{ '--d': '0.15s', display: 'flex', justifyContent: 'center' }}>
          <PhotoOrbit />
        </div>
      </div>
    </section>
  )
}