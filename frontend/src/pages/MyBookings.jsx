import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api'

const STATUS_STYLE = {
  confirmed: { bg: 'rgba(0,230,118,0.1)', color: 'var(--accent)', border: 'rgba(0,230,118,0.3)' },
  cancelled: { bg: 'rgba(255,71,87,0.1)', color: 'var(--danger)', border: 'rgba(255,71,87,0.3)' },
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(null)

  const fetchBookings = () => {
    api.get('/bookings/my').then(res => setBookings(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { fetchBookings() }, [])

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return
    setCancelling(id)
    try {
      await api.delete(`/bookings/${id}`)
      fetchBookings()
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to cancel')
    } finally {
      setCancelling(null)
    }
  }

  const isPast = (date, endTime) => {
    const bookingEnd = new Date(`${date}T${endTime}`)
    return bookingEnd < new Date()
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1 className="section-title" style={{ marginBottom: '8px' }}>My <span>Bookings</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '36px' }}>Track and manage all your turf bookings</p>

        {loading ? (
          <div className="loading-wrapper"><div className="spinner" /></div>
        ) : bookings.length === 0 ? (
          <div className="loading-wrapper" style={{ flexDirection: 'column', gap: '20px' }}>
            <div style={{ fontSize: '3rem' }}>📅</div>
            <p style={{ color: 'var(--text-secondary)' }}>No bookings yet!</p>
            <Link to="/turfs" className="btn btn-primary">Browse Turfs</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {bookings.map(b => {
              const st = STATUS_STYLE[b.status] || STATUS_STYLE.confirmed
              const past = isPast(b.date, b.endTime ?? b.end_time)
              return (
                <div key={b.id} className="card" style={{ padding: '24px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                  {/* Turf Image */}
                  <div style={{ width: '100px', height: '80px', borderRadius: 'var(--radius)', overflow: 'hidden', flexShrink: 0 }}>
                    <img
                      src={b.turf?.imageUrl || b.turf?.image_url || 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=200'}
                      alt={b.turf.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => { e.target.src = 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=200' }}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{b.turf.name}</h3>
                      <span style={{
                        padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700,
                        background: st.bg, color: st.color, border: `1px solid ${st.border}`,
                        textTransform: 'uppercase'
                      }}>
                        {past && b.status === 'confirmed' ? 'Completed' : b.status}
                      </span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>📍 {b.turf.location}</p>
                    <div style={{ display: 'flex', gap: '20px', marginTop: '12px', flexWrap: 'wrap' }}>
                      {[
                        ['📅', b.date],
                        ['🕐', `${b.startTime ?? b.start_time} – ${b.endTime ?? b.end_time}`],
                        ['💰', `₹${(b.totalPrice ?? b.total_price ?? 0).toLocaleString()}`],
                        ['🏷️', `#${b.id}`],
                      ].map(([icon, val]) => (
                        <div key={val} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {icon} <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
                    <Link to={`/turfs/${b.turfId ?? b.turf_id}`} className="btn btn-ghost btn-sm">View Turf</Link>
                    {b.status === 'confirmed' && !past && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleCancel(b.id)}
                        disabled={cancelling === b.id}
                      >
                        {cancelling === b.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
