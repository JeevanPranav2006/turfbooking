import { useEffect, useState } from 'react'
import api from '../api/api'

const EMPTY_FORM = {
  name: '', location: '', sport: 'football',
  pricePerHour: '', description: '',
  imageUrl: '', amenities: '', rating: '4.5'
}

const SPORTS = ['football', 'cricket', 'tennis', 'badminton', 'basketball']

export default function OwnerDashboard() {
  const [tab, setTab] = useState('turfs')
  const [turfs, setTurfs] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [t, b] = await Promise.all([api.get('/turfs/owner'), api.get('/bookings/owner')])
      setTurfs(t.data)
      setBookings(b.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setSubmitting(true)
    try {
      const payload = {
        ...form,
        pricePerHour: parseFloat(form.pricePerHour),
        rating: parseFloat(form.rating),
        amenities: form.amenities
          ? JSON.stringify(form.amenities.split(',').map(a => a.trim()).filter(Boolean))
          : null,
      }
      if (editingId) {
        await api.put(`/turfs/${editingId}`, payload)
      } else {
        await api.post('/turfs', payload)
      }
      setForm(EMPTY_FORM)
      setEditingId(null)
      setShowForm(false)
      fetchAll()
    } catch (err) {
      setFormError(err.response?.data?.detail || 'Failed to save turf')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (turf) => {
    let amenitiesStr = ''
    try { amenitiesStr = JSON.parse(turf.amenities || '[]').join(', ') } catch {}
    setForm({
      name: turf.name, location: turf.location, sport: turf.sport,
      pricePerHour: turf.pricePerHour, description: turf.description || '',
      imageUrl: turf.imageUrl || '', amenities: amenitiesStr, rating: turf.rating,
    })
    setEditingId(turf.id)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this turf?')) return
    try {
      await api.delete(`/turfs/${id}`)
      fetchAll()
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed')
    }
  }

  const handleCancelBooking = async (id) => {
    if (!confirm('Cancel this booking?')) return
    try {
      await api.delete(`/bookings/${id}`)
      fetchAll()
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed')
    }
  }

  const stats = {
    totalTurfs: turfs.length,
    totalBookings: bookings.length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    revenue: bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + b.totalPrice, 0),
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1 className="section-title" style={{ marginBottom: '8px' }}>Owner <span>Portal</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Manage your turfs and view bookings</p>

        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: '36px' }}>
          {[
            { label: 'My Turfs', value: stats.totalTurfs, icon: '🏟️', color: 'var(--accent)' },
            { label: 'Total Bookings', value: stats.totalBookings, icon: '📅', color: 'var(--info)' },
            { label: 'Confirmed', value: stats.confirmed, icon: '✅', color: 'var(--accent)' },
            { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: '💰', color: '#ffd700' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{s.icon}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {['turfs', 'bookings'].map(t => (
            <button
              key={t}
              className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setTab(t)}
              style={{ textTransform: 'capitalize' }}
            >
              {t === 'turfs' ? '🏟️ My Turfs' : '📅 Bookings'}
            </button>
          ))}
          {tab === 'turfs' && (
            <button
              className="btn btn-outline btn-sm"
              style={{ marginLeft: 'auto' }}
              onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(s => !s) }}
            >
              {showForm ? 'Cancel' : '+ Add Turf'}
            </button>
          )}
        </div>

        {/* Add/Edit Turf Form */}
        {tab === 'turfs' && showForm && (
          <div className="card" style={{ padding: '28px', marginBottom: '28px' }}>
            <h3 style={{ marginBottom: '20px', fontWeight: 700 }}>{editingId ? '✏️ Edit Turf' : '➕ Add New Turf'}</h3>
            {formError && <div className="alert alert-error" style={{ marginBottom: '16px' }}>⚠️ {formError}</div>}
            <form onSubmit={handleFormSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                ['name', 'Turf Name', 'text', 'Green Arena'],
                ['location', 'Location', 'text', 'RS Puram, Coimbatore'],
                ['pricePerHour', 'Price per Hour (₹)', 'number', '800'],
                ['rating', 'Rating (1-5)', 'number', '4.5'],
                ['imageUrl', 'Image URL', 'text', 'https://...'],
                ['amenities', 'Amenities (comma-separated)', 'text', 'Floodlights, Parking'],
              ].map(([field, label, type, ph]) => (
                <div key={field} className="form-group">
                  <label>{label}</label>
                  <input
                    className="form-control"
                    type={type}
                    placeholder={ph}
                    value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    required={['name', 'location', 'pricePerHour'].includes(field)}
                    step={type === 'number' ? '0.01' : undefined}
                  />
                </div>
              ))}
              <div className="form-group">
                <label>Sport</label>
                <select className="form-control" value={form.sport} onChange={e => setForm({ ...form, sport: e.target.value })}>
                  {SPORTS.map(s => <option key={s} value={s} style={{ background: 'var(--bg-secondary)' }}>{s}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Description</label>
                <textarea
                  className="form-control"
                  placeholder="Describe the turf..."
                  rows={3}
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  style={{ resize: 'vertical' }}
                />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingId(null); setForm(EMPTY_FORM) }}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update Turf' : 'Add Turf'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading-wrapper"><div className="spinner" /></div>
        ) : tab === 'turfs' ? (
          /* Turfs Table */
          <div className="card" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
                  {['Turf', 'Sport', 'Location', 'Price/hr', 'Rating', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {turfs.map(turf => (
                  <tr key={turf.id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 16px', fontWeight: 600 }}>{turf.name}</td>
                    <td style={{ padding: '14px 16px', textTransform: 'capitalize', color: 'var(--accent)' }}>{turf.sport}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{turf.location}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600 }}>₹{turf.pricePerHour}</td>
                    <td style={{ padding: '14px 16px', color: '#ffd700' }}>⭐ {turf.rating}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(turf)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(turf.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Bookings Table */
          <div className="card" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
                  {['#', 'Turf', 'Date', 'Time', 'Price', 'Status', 'Action'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>#{b.id}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600 }}>{b.turf.name}</td>
                    <td style={{ padding: '14px 16px' }}>{b.date}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{b.startTime}–{b.endTime}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--accent)' }}>₹{b.totalPrice}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700,
                        background: b.status === 'confirmed' ? 'rgba(0,230,118,0.1)' : 'rgba(255,71,87,0.1)',
                        color: b.status === 'confirmed' ? 'var(--accent)' : 'var(--danger)',
                        textTransform: 'uppercase'
                      }}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      {b.status === 'confirmed' && (
                        <button className="btn btn-danger btn-sm" onClick={() => handleCancelBooking(b.id)}>Cancel</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
