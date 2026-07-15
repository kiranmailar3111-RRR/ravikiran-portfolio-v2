import useScrollReveal from '../hooks/useScrollReveal'
import {
  FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaPhp, FaLaravel, FaNodeJs,
  FaDatabase, FaWordpress, FaShopify, FaJoomla, FaGitAlt, FaFigma,
  FaFilePdf, FaShieldAlt, FaUserShield, FaPuzzlePiece, FaCubes,
  FaProjectDiagram, FaExchangeAlt, FaChartBar, FaBolt, FaBrain,
  FaWhatsapp, FaArrowsAlt, FaWind,
} from 'react-icons/fa'
import {
  SiJavascript, SiTailwindcss, SiVite, SiExpress, SiMysql, SiLivewire,
  SiJsonwebtokens, SiPhpmyadmin, SiWoocommerce, SiElementor, SiGutenberg,
  SiPostman, SiGoogleanalytics, SiMeta,
} from 'react-icons/si'
import { TbApi, TbBrandVscode, TbServer2 } from 'react-icons/tb'
import { MdOutlineWebAsset, MdDesignServices } from 'react-icons/md'

const skillGroups = [
  {
    label: 'Frontend', color: '#60a5fa', note: 'daily driver',
    skills: [
      { name: 'HTML5', Icon: FaHtml5, c: '#E34F26' },
      { name: 'CSS3', Icon: FaCss3Alt, c: '#1572B6' },
      { name: 'JavaScript ES6+', Icon: SiJavascript, c: '#F7DF1E' },
      { name: 'React.js', Icon: FaReact, c: '#61DAFB' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, c: '#38BDF8' },
      { name: 'Bootstrap', Icon: FaBootstrap, c: '#7952B3' },
      { name: 'Vite', Icon: SiVite, c: '#A78BFA' },
      { name: 'Recharts', Icon: FaChartBar, c: '#22d3ee' },
      { name: 'jsPDF', Icon: FaFilePdf, c: '#f87171' },
    ],
  },
  {
    label: 'Backend', color: '#a78bfa', note: 'core strength',
    skills: [
      { name: 'PHP', Icon: FaPhp, c: '#777BB4' },
      { name: 'Laravel', Icon: FaLaravel, c: '#FF2D20' },
      { name: 'Livewire', Icon: SiLivewire, c: '#FB70A9' },
      { name: 'Node.js', Icon: FaNodeJs, c: '#3C873A' },
      { name: 'Express.js', Icon: SiExpress, c: '#e2e8f0' },
      { name: 'REST API', Icon: TbApi, c: '#34d399' },
      { name: 'Sanctum', Icon: FaShieldAlt, c: '#fbbf24' },
      { name: 'JWT', Icon: SiJsonwebtokens, c: '#e2e8f0' },
      { name: 'Laravel Breeze', Icon: FaWind, c: '#60a5fa' },
    ],
  },
  {
    label: 'Database', color: '#22d3ee', note: 'design → tuning',
    skills: [
      { name: 'MySQL', Icon: SiMysql, c: '#4479A1' },
      { name: 'Eloquent ORM', Icon: FaDatabase, c: '#FF2D20' },
      { name: 'Query Builder', Icon: TbServer2, c: '#22d3ee' },
      { name: 'phpMyAdmin', Icon: SiPhpmyadmin, c: '#6C78AF' },
      { name: 'Database Design', Icon: FaProjectDiagram, c: '#a78bfa' },
      { name: 'Migrations', Icon: FaExchangeAlt, c: '#34d399' },
    ],
  },
  {
    label: 'CMS & E-commerce', color: '#34d399', note: '25+ sites shipped',
    skills: [
      { name: 'WordPress', Icon: FaWordpress, c: '#21759B' },
      { name: 'WooCommerce', Icon: SiWoocommerce, c: '#96588A' },
      { name: 'Shopify', Icon: FaShopify, c: '#95BF47' },
      { name: 'Joomla', Icon: FaJoomla, c: '#5091CD' },
      { name: 'Elementor', Icon: SiElementor, c: '#92003B' },
      { name: 'WPBakery', Icon: FaCubes, c: '#34d399' },
      { name: 'Gutenberg', Icon: SiGutenberg, c: '#21759B' },
      { name: 'ACF', Icon: FaPuzzlePiece, c: '#00D3AE' },
      { name: 'Yoast SEO', Icon: MdOutlineWebAsset, c: '#A4286A' },
    ],
  },
  {
    label: 'Tools & DevOps', color: '#fbbf24', note: 'ship it',
    skills: [
      { name: 'Git & GitHub', Icon: FaGitAlt, c: '#F05032' },
      { name: 'cPanel', Icon: TbServer2, c: '#FF6C2C' },
      { name: 'Hostinger', Icon: TbServer2, c: '#673DE6' },
      { name: 'Postman', Icon: SiPostman, c: '#FF6C37' },
      { name: 'VS Code', Icon: TbBrandVscode, c: '#3B9AE1' },
      { name: 'Figma', Icon: FaFigma, c: '#F24E1E' },
      { name: 'Canva', Icon: MdDesignServices, c: '#00C4CC' },
    ],
  },
  {
    label: 'AI & Integrations', color: '#f87171', note: 'exploring',
    skills: [
      { name: 'Groq API', Icon: FaBolt, c: '#F55036' },
      { name: 'LLaMA 3 (8B)', Icon: SiMeta, c: '#0668E1' },
      { name: 'Google Analytics', Icon: SiGoogleanalytics, c: '#E37400' },
      { name: 'Spatie Permission', Icon: FaUserShield, c: '#34d399' },
      { name: 'SortableJS', Icon: FaArrowsAlt, c: '#60a5fa' },
      { name: 'DomPDF', Icon: FaFilePdf, c: '#f87171' },
      { name: 'WhatsApp API', Icon: FaWhatsapp, c: '#25D366' },
      { name: 'AI Concepts', Icon: FaBrain, c: '#a78bfa' },
    ],
  },
]

export default function Skills() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="skills" className="section" ref={ref} style={{
      background: 'linear-gradient(180deg, transparent, rgba(10,15,30,0.4), transparent)',
    }}>
      <div className="section-inner">
        <div className={`reveal ${visible ? 'in' : ''}`} style={{ marginBottom: '60px' }}>
          <div className="eyebrow"><b>//</b> technical_skills</div>
          <h2 className="section-title">
            My tech <span className="grad-text">arsenal</span>
          </h2>
          {visible && <div className="title-rule" />}
        </div>

        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {skillGroups.map((g, gi) => (
            <div key={g.label} className={`card reveal ${visible ? 'in' : ''}`} style={{ '--d': `${gi * 0.09}s`, padding: '26px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em',
                  color: g.color, textTransform: 'uppercase',
                }}>
                  <span aria-hidden="true" style={{ width: '22px', height: '2px', background: g.color, borderRadius: '1px' }} />
                  {g.label}
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)',
                }}>{g.note}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {g.skills.map((s, si) => (
                  <span
                    key={s.name}
                    className={`chip reveal ${visible ? 'in' : ''}`}
                    style={{
                      '--d': `${gi * 0.09 + si * 0.03}s`,
                      background: g.color + '10',
                      borderColor: g.color + '28',
                      color: 'var(--ink-2)',
                      cursor: 'default',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--ink)'
                      e.currentTarget.style.background = g.color + '22'
                      e.currentTarget.style.borderColor = g.color + '60'
                      e.currentTarget.style.transform = 'translateY(-2px) scale(1.04)'
                      e.currentTarget.style.boxShadow = `0 6px 20px ${g.color}30`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--ink-2)'
                      e.currentTarget.style.background = g.color + '10'
                      e.currentTarget.style.borderColor = g.color + '28'
                      e.currentTarget.style.transform = 'translateY(0) scale(1)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <s.Icon size={13} color={s.c} aria-hidden="true" />
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
