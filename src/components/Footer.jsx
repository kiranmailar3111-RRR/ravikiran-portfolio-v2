export default function Footer() {
  return (
    <footer style={{
      padding: '36px 24px', textAlign: 'center',
      borderTop: '1px solid var(--line)',
      position: 'relative', zIndex: 1,
    }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-3)' }}>
        <span style={{ color: 'var(--sky)' }}>const</span> author = <span style={{ color: 'var(--mint)' }}>"Ravikiran G Mailar"</span>;
        <span style={{ color: 'var(--ink-3)' }}> // © {new Date().getFullYear()} · built with React + Vite</span>
      </p>
    </footer>
  )
}
