import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSaved, unsaveProfile } from '../services/storage'
import EmptyState from '../components/EmptyState'
import './SavedPage.css'

const SavedPage = () => {
  const [saved, setSaved] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const savedProfiles = getSaved()
    setSaved(savedProfiles)
  }, [])

  const handleUnsave = (profileId, e) => {
    e.stopPropagation()
    unsaveProfile(profileId)
    const updatedSaved = getSaved()
    setSaved(updatedSaved)
  }

  if (saved.length === 0) {
    return (
      <div className="saved-page">
        <div className="saved-header">
          <h1 className="saved-title">Избранное</h1>
        </div>
        <EmptyState
          title="Нет сохраненных профилей"
          message="Сохраняйте понравившиеся профили, чтобы вернуться к ним позже"
          actionLabel="Начать поиск"
          onAction={() => navigate('/')}
        />
      </div>
    )
  }

  return (
    <div className="saved-page">
      <div className="saved-header">
        <h1 className="saved-title">Избранное</h1>
      </div>
      
      <div className="saved-grid">
        {saved.map(profile => (
          <div key={profile.id} className="saved-card">
            <div className="saved-image-container">
              <img 
                src={profile.photo} 
                alt={profile.name}
                className="saved-image"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200x200?text=' + profile.name
                }}
              />
              {profile.verified && (
                <div className="verified-badge-small">✓</div>
              )}
              <button 
                className="unsave-button"
                onClick={(e) => handleUnsave(profile.id, e)}
                aria-label="Удалить из избранного"
              >
                ×
              </button>
            </div>
            <div className="saved-info">
              <h3 className="saved-name">{profile.name}, {profile.age}</h3>
              <p className="saved-city">{profile.city}</p>
              <div className="saved-interests">
                {profile.interests.slice(0, 3).map((interest, index) => (
                  <span key={index} className="saved-interest-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SavedPage
