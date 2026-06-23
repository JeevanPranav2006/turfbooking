import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api/api'
import TurfCard from '../components/TurfCard'

const SPORTS = ['all', 'football', 'cricket', 'tennis', 'badminton']
const SPORT_ICONS = { all: '🏟️', football: '⚽', cricket: '🏏', tennis: '🎾', badminton: '🏸' }

export default function Turfs() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [turfs, setTurfs] = useState([])
  const [loading, setLoading] = useState(true)
  const [sport, setSport] = useState(searchParams.get('sport') || 'all')
  const [search, setSearch] = useState('')

  const fetchTurfs = async (selectedSport, searchTerm) => {
    setLoading(true)
    try {
      const params = {}
      if (selectedSport && selectedSport !== 'all') params.sport = selectedSport
      if (searchTerm) params.location = searchTerm
      const res = await api.get('/turfs', { params })
      setTurfs(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTurfs(sport, search)
  }, [sport])

  const handleSportChange = (s) => {
    setSport(s)
    setSearchParams(s !== 'all' ? { sport: s } : {})
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchTurfs(sport, search)
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{ marginBottom: '40px' }}>
          <h1 className="section-title">Browse <span>Turfs</span></h1>
          <p className="section-subtitle">Find the perfect venue for your game</p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', marginBottom: '24px', maxWidth: '500px' }}>
            <input
              className="form-control"
              placeholder="Search by location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ flexShrink: 0 }}>Search</button>
          </form>

          {/* Sport Filter */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {SPORTS.map(s => (
              <button
                key={s}
                className={`btn btn-sm ${sport === s ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => handleSportChange(s)}
                style={{ textTransform: 'capitalize' }}
              >
                {SPORT_ICONS[s]} {s}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-wrapper"><div className="spinner" /></div>
        ) : turfs.length === 0 ? (
          <div className="loading-wrapper" style={{ color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '3rem' }}>🏟️</div>
            <p>No turfs found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
              {turfs.length} turf{turfs.length !== 1 ? 's' : ''} found
            </p>
            <div className="grid-3">
              {turfs.map(turf => <TurfCard key={turf.id} turf={turf} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
