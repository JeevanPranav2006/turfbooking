import { Link } from 'react-router-dom'
import './TurfCard.css'

const SPORT_ICONS = {
  football: '⚽',
  cricket: '🏏',
  tennis: '🎾',
  badminton: '🏸',
  basketball: '🏀',
}

export default function TurfCard({ turf }) {
  const icon = SPORT_ICONS[turf.sport] || '🏟️'

  // Java returns camelCase: pricePerHour, imageUrl, amenities, rating
  const pricePerHour = turf.pricePerHour ?? turf.price_per_hour ?? 0
  const imageUrl = turf.imageUrl ?? turf.image_url ?? null
  const rating = turf.rating ?? 0

  const amenities = (() => {
    try { return JSON.parse(turf.amenities || '[]') }
    catch { return [] }
  })()

  return (
    <div className="turf-card card fade-in-up">
      <div className="turf-card-img-wrap">
        <img
          src={imageUrl || `https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600`}
          alt={turf.name}
          className="turf-card-img"
          onError={e => { e.target.src = `https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600` }}
        />
        <div className="turf-card-sport-badge">
          {icon} <span>{turf.sport}</span>
        </div>
        <div className="turf-card-rating">⭐ {rating.toFixed(1)}</div>
      </div>

      <div className="turf-card-body">
        <h3 className="turf-card-name">{turf.name}</h3>
        <p className="turf-card-location">📍 {turf.location}</p>

        {amenities.length > 0 && (
          <div className="turf-card-amenities">
            {amenities.slice(0, 3).map(a => (
              <span key={a} className="amenity-tag">{a}</span>
            ))}
            {amenities.length > 3 && (
              <span className="amenity-tag">+{amenities.length - 3}</span>
            )}
          </div>
        )}

        <div className="turf-card-footer">
          <div className="turf-price">
            <span className="price-amount">₹{pricePerHour.toLocaleString()}</span>
            <span className="price-unit">/hr</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to={`/turfs/${turf.id}`} className="btn btn-ghost btn-sm">Details</Link>
            <Link to={`/book/${turf.id}`} className="btn btn-primary btn-sm">Book Now</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
