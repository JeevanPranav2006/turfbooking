import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px 0 24px',
      marginTop: '60px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '32px' }}>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '12px' }}>
              🏟️ Turf<span style={{ color: 'var(--accent)' }}>Book</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.8 }}>
              Book premium sports turfs instantly. Best prices, top locations, seamless experience.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '12px', fontWeight: 600 }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[['Home', '/'], ['Browse Turfs', '/turfs'], ['My Bookings', '/my-bookings']].map(([label, path]) => (
                <Link key={path} to={path} style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '12px', fontWeight: 600 }}>Sports</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['⚽ Football', '🏏 Cricket', '🎾 Tennis', '🏸 Badminton'].map(s => (
                <Link key={s} to={`/turfs?sport=${s.split(' ')[1].toLowerCase()}`}
                  style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  {s}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '12px', fontWeight: 600 }}>Contact</h4>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 2 }}>
              <div>📧 support@turfbook.in</div>
              <div>📞 +91 9876543210</div>
              <div>📍 Coimbatore, India</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          © 2026 TurfBook. All rights reserved. Made with Love   for sports lovers.
        </div>
      </div>
    </footer>
  )
}
