import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/api'

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [turf, setTurf] = useState(null)
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0])
  const [slots, setSlots] = useState([])
  const [selectedSlots, setSelectedSlots] = useState([])
  const [loading, setLoading] = useState(false)
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    api.get(`/turfs/${id}`).then(res => setTurf(res.data)).catch(() => navigate('/turfs'))
  }, [id])

  useEffect(() => {
    if (date) {
      setSlotsLoading(true)
      api.get(`/bookings/slots/${id}`, { params: { date } })
        .then(res => setSlots(res.data))
        .catch(() => setSlots([]))
        .finally(() => setSlotsLoading(false))
      setSelectedSlots([])
    }
  }, [date, id])

  const toggleSlot = (slot) => {
    if (!slot.available) return
    setSelectedSlots(prev => {
      const exists = prev.find(s => s.start === slot.start)
      if (exists) return prev.filter(s => s.start !== slot.start)
      return [...prev, slot]
    })
  }

  const getStartEnd = () => {
    if (selectedSlots.length === 0) return null
    const sorted = [...selectedSlots].sort((a, b) => a.start.localeCompare(b.start))
    return { start: sorted[0].start, end: sorted[sorted.length - 1].end }
  }

  const totalHours = selectedSlots.length
  const totalPrice = turf ? totalHours * (turf.pricePerHour ?? turf.price_per_hour ?? 0) : 0

  const handleConfirm = async () => {
    const range = getStartEnd()
    if (!range) return
    setLoading(true)
    setError('')
    try {
      await api.post('/bookings', {
        turfId: parseInt(id),
        date,
        startTime: range.start,
        endTime: range.end,
      })
      setSuccess(true)
    } catch (err) {
      setError(err.response?.data?.detail || 'Booking failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="page-wrapper">
        <div className="container" style={{ maxWidth: '500px', textAlign: 'center', paddingTop: '80px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🎉</div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>Booking Confirmed!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.7 }}>
            Your turf at <strong style={{ color: 'var(--text-primary)' }}>{turf?.name}</strong> on{' '}
            <strong style={{ color: 'var(--accent)' }}>{date}</strong> from{' '}
            <strong style={{ color: 'var(--accent)' }}>{getStartEnd()?.start} – {getStartEnd()?.end}</strong> is confirmed!
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-ghost" onClick={() => navigate('/my-bookings')}>My Bookings</button>
            <button className="btn btn-primary" onClick={() => navigate('/turfs')}>Book Another</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '860px' }}>
        <h1 className="section-title" style={{ marginBottom: '8px' }}>Book a <span>Slot</span></h1>
        {turf && (
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
            {turf.name} · 📍 {turf.location} · ₹{(turf.pricePerHour ?? turf.price_per_hour ?? 0)}/hr
          </p>
        )}

        {/* Date Picker */}
        <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: 700 }}>📅 Select Date</h3>
          <input
            type="date"
            className="form-control"
            style={{ maxWidth: '240px' }}
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        {/* Slot Grid */}
        <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: 700 }}>🕐 Select Time Slots</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px' }}>
            Click to select. You can select multiple consecutive slots.
          </p>

          {slotsLoading ? (
            <div className="loading-wrapper" style={{ minHeight: '120px' }}><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
              {slots.map(slot => {
                const isSelected = selectedSlots.find(s => s.start === slot.start)
                return (
                  <button
                    key={slot.start}
                    onClick={() => toggleSlot(slot)}
                    disabled={!slot.available}
                    style={{
                      padding: '12px 8px',
                      borderRadius: 'var(--radius)',
                      border: '1.5px solid',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      cursor: slot.available ? 'pointer' : 'not-allowed',
                      transition: 'var(--transition)',
                      background: !slot.available
                        ? 'rgba(255,71,87,0.08)'
                        : isSelected
                          ? 'var(--accent)'
                          : 'var(--bg-secondary)',
                      borderColor: !slot.available
                        ? 'rgba(255,71,87,0.3)'
                        : isSelected
                          ? 'var(--accent)'
                          : 'var(--border)',
                      color: !slot.available
                        ? 'var(--danger)'
                        : isSelected
                          ? '#000'
                          : 'var(--text-primary)',
                    }}
                  >
                    {slot.start}<br />
                    <span style={{ fontWeight: 400, opacity: 0.7, fontSize: '0.75rem' }}>
                      {slot.available ? (isSelected ? '✓ Selected' : 'Available') : 'Booked'}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* Legend */}
          <div style={{ display: 'flex', gap: '20px', marginTop: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--accent)', display: 'inline-block' }} /> Selected
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--bg-secondary)', border: '1px solid var(--border)', display: 'inline-block' }} /> Available
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(255,71,87,0.3)', display: 'inline-block' }} /> Booked
            </span>
          </div>
        </div>

        {/* Summary */}
        {selectedSlots.length > 0 && (
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px', fontWeight: 700 }}>🧾 Booking Summary</h3>
            {error && <div className="alert alert-error" style={{ marginBottom: '16px' }}>⚠️ {error}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
              {[
                ['Turf', turf?.name],
                ['Date', date],
                ['Time', `${getStartEnd()?.start} – ${getStartEnd()?.end}`],
                ['Duration', `${totalHours} hour${totalHours > 1 ? 's' : ''}`],
                ['Total Price', `₹${totalPrice.toLocaleString()}`],
              ].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: label === 'Total Price' ? 800 : 500, color: label === 'Total Price' ? 'var(--accent)' : 'var(--text-primary)' }}>{val}</span>
                </div>
              ))}
            </div>
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem' }}
              onClick={handleConfirm}
              disabled={loading}
            >
              {loading ? 'Confirming...' : '✅ Confirm Booking'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
