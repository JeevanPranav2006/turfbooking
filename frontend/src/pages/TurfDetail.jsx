import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api/api'

const SPORT_ICONS = { football: '⚽', cricket: '🏏', tennis: '🎾', badminton: '🏸' }

export default function TurfDetail() {
  const { id } = useParams()
  const [turf, setTurf] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get(`/turfs/${id}`)
      .then(res => setTurf(res.data))
      .catch(() => setError('Turf not found.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="page-wrapper loading-wrapper"><div className="spinner" /></div>
  if (error) return <div className="page-wrapper loading-wrapper"><p style={{ color: 'var(--danger)' }}>{error}</p></div>

  const amenities = (() => { try { return JSON.parse(turf.amenities || '[]') } catch { return [] } })()
  const icon = SPORT_ICONS[turf.sport] || '🏟️'

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Back */}
        <Link to="/turfs" className="btn btn-ghost btn-sm" style={{ marginBottom: '24px', display: 'inline-flex' }}>
          ← Back to Turfs
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'start' }}>
          {/* Left */}
          <div>
            {/* Image */}
            <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '28px', height: '360px' }}>
              <img
                src={turf.imageUrl || turf.image_url || 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800'}
                alt={turf.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800' }}
              />
              <div style={{
                position: 'absolute', top: 16, left: 16,
                background: 'rgba(8,12,20,0.85)', backdropFilter: 'blur(8px)',
                padding: '6px 14px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 600,
                border: '1px solid var(--border-accent)', color: 'var(--accent)',
              }}>
                {icon} {turf.sport}
              </div>
              <div style={{
                position: 'absolute', top: 16, right: 16,
                background: 'rgba(8,12,20,0.85)', backdropFilter: 'blur(8px)',
                padding: '6px 12px', borderRadius: '8px', fontWeight: 700, color: '#ffd700'
              }}>
                ⭐ {(turf.rating ?? 0).toFixed(1)}
              </div>
            </div>

            {/* Info */}
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>{turf.name}</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '1rem' }}>📍 {turf.location}</p>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '28px' }}>{turf.description}</p>

            {/* Amenities */}
            {amenities.length > 0 && (
              <div>
                <h3 style={{ marginBottom: '14px', fontWeight: 700 }}>🎯 Amenities</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {amenities.map(a => (
                    <div key={a} style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      padding: '8px 16px', borderRadius: 'var(--radius)',
                      fontSize: '0.875rem', color: 'var(--text-secondary)'
                    }}>
                      ✓ {a}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — Booking Card */}
          <div className="card" style={{ padding: '28px', position: 'sticky', top: '90px' }}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent)' }}>
                ₹{(turf.pricePerHour ?? turf.price_per_hour ?? 0).toLocaleString()}
                <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>/hr</span>
              </div>
            </div>

            <div className="divider" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              {[
                ['Sport', `${icon} ${turf.sport}`],
                ['Location', turf.location],
                ['Rating', `⭐ ${(turf.rating ?? 0).toFixed(1)} / 5.0`],
                ['Availability', '🟢 Open 6 AM – 10 PM'],
              ].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: 500, textTransform: 'capitalize' }}>{val}</span>
                </div>
              ))}
            </div>

            <Link to={`/book/${turf.id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '14px' }}>
              Book This Turf
            </Link>
            <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Free cancellation · Instant confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
