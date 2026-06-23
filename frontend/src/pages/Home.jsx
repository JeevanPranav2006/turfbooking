import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api'
import TurfCard from '../components/TurfCard'
import './Home.css'

const SPORTS = [
  { icon: '⚽', label: 'Football', value: 'football' },
  { icon: '🏏', label: 'Cricket', value: 'cricket' },
  { icon: '🎾', label: 'Tennis', value: 'tennis' },
  { icon: '🏸', label: 'Badminton', value: 'badminton' },
]

const STATS = [
  { value: '50+', label: 'Turfs Available' },
  { value: '5K+', label: 'Happy Players' },
  { value: '10+', label: 'Locations' },
  { value: '4.8★', label: 'Average Rating' },
]

const HOW_IT_WORKS = [
  { step: '01', icon: '🔍', title: 'Browse Turfs', desc: 'Explore premium sports turfs near you. Filter by sport, location, or price.' },
  { step: '02', icon: '📅', title: 'Pick a Slot', desc: 'Choose your preferred date and time slot. See real-time availability.' },
  { step: '03', icon: '✅', title: 'Confirm & Play', desc: 'Confirm your booking instantly. Get ready to play!' },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/turfs').then(res => {
      setFeatured(res.data.slice(0, 3))
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-glow" />
        <div className="container hero-content">
          <div className="hero-badge fade-in">🏆 #1 Turf Booking Platform</div>
          <h1 className="hero-title fade-in-up">
            Book Your Perfect<br />
            <span className="hero-title-accent">Sports Turf</span>
          </h1>
          <p className="hero-subtitle fade-in-up">
            Play football, cricket, tennis and more at premium turfs near you.<br />
            Instant booking · Best prices · Top facilities
          </p>
          <div className="hero-cta fade-in-up">
            <Link to="/turfs" className="btn btn-primary btn-lg">Browse Turfs →</Link>
            <Link to="/register" className="btn btn-outline btn-lg">Get Started Free</Link>
          </div>

          {/* Sport Pills */}
          <div className="hero-sports fade-in">
            {SPORTS.map(s => (
              <Link key={s.value} to={`/turfs?sport=${s.value}`} className="sport-pill">
                {s.icon} {s.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(stat => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Turfs ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
            <div>
              <h2 className="section-title">Featured <span>Turfs</span></h2>
              <p className="section-subtitle" style={{ marginBottom: 0 }}>Top-rated venues for your next game</p>
            </div>
            <Link to="/turfs" className="btn btn-outline btn-sm">View All →</Link>
          </div>

          {loading ? (
            <div className="loading-wrapper"><div className="spinner" /></div>
          ) : (
            <div className="grid-3">
              {featured.map(turf => <TurfCard key={turf.id} turf={turf} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section how-section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>How It <span>Works</span></h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Book your turf in 3 simple steps</p>
          <div className="how-grid">
            {HOW_IT_WORKS.map(item => (
              <div key={item.step} className="how-card card">
                <div className="how-step">{item.step}</div>
                <div className="how-icon">{item.icon}</div>
                <h3 className="how-title">{item.title}</h3>
                <p className="how-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-glow" />
            <h2>Ready to Play? 🏃</h2>
            <p>Join thousands of players booking turfs every day.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
              <Link to="/turfs" className="btn btn-primary btn-lg">Book a Turf Now</Link>
              <Link to="/register" className="btn btn-outline btn-lg">Create Free Account</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
