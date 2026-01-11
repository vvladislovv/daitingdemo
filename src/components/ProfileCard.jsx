import { useState, useEffect } from 'react'
import { saveProfile, unsaveProfile, getSaved, getProfileRating, getProfileReviews } from '../services/storage'
import { useSwipe } from '../hooks/useSwipe'
import { hapticFeedback } from '../utils/telegram'
import './ProfileCard.css'

const ProfileCard = ({ profile, onLike, onDislike, onSkip }) => {
  const [isSaved, setIsSaved] = useState(false)
  const [rating, setRating] = useState(profile.rating || 0)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const saved = getSaved()
    setIsSaved(saved.some(p => p.id === profile.id))
    
    const profileRating = getProfileRating(profile.id)
    const profileReviews = getProfileReviews(profile.id)
    setRating(profileRating || profile.rating || 0)
    setReviews(profileReviews)
  }, [profile.id, profile.rating])
  
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState(null)

  const { cardRef, isDragging, offset } = useSwipe(
    () => handleAction('dislike'),
    () => handleAction('like'),
    () => handleAction('skip')
  )

  const handleAction = (action) => {
    hapticFeedback('impact', 'medium')
    setIsAnimating(true)
    setDirection(action)
    
    setTimeout(() => {
      if (action === 'like') {
        onLike()
      } else if (action === 'dislike') {
        onDislike()
      } else {
        onSkip()
      }
      setIsAnimating(false)
      setDirection(null)
    }, 300)
  }

  const rotation = offset.x * 0.15
  const opacity = isDragging ? Math.max(0.3, 1 - Math.abs(offset.x) / 300) : 1
  
  const cardStyle = {
    transform: isDragging 
      ? `translateX(${offset.x}px) rotate(${rotation}deg)` 
      : isAnimating 
        ? '' 
        : 'none',
    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    opacity: isAnimating ? 0 : opacity
  }

  const showLikeOverlay = isDragging && offset.x > 50
  const showDislikeOverlay = isDragging && offset.x < -50

  return (
    <div 
      ref={cardRef}
      className={`profile-card ${isAnimating ? `animate-${direction}` : ''}`}
      style={cardStyle}
    >
      {showLikeOverlay && (
        <div className="swipe-overlay swipe-like">
          <div className="swipe-text">ДА</div>
        </div>
      )}
      {showDislikeOverlay && (
        <div className="swipe-overlay swipe-dislike">
          <div className="swipe-text">НЕТ</div>
        </div>
      )}
      <div className="profile-image-container">
        <img 
          src={profile.photo} 
          alt={profile.name}
          className="profile-image"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x600?text=' + profile.name
          }}
        />
        {profile.verified && (
          <div className="verified-badge">✓</div>
        )}
      </div>
      
      <div className="profile-info">
        <div className="profile-header-info">
          <h2 className="profile-name">
            {profile.name}, {profile.age} лет
          </h2>
          {rating > 0 && (
            <div className="profile-rating">
              <span className="rating-stars">
                {'★'.repeat(Math.floor(rating))}
                {'☆'.repeat(5 - Math.floor(rating))}
              </span>
              <span className="rating-value">{rating.toFixed(1)}</span>
              {reviews.length > 0 && (
                <span className="rating-count">({reviews.length})</span>
              )}
            </div>
          )}
        </div>
        
        <div className="profile-interests">
          <span className="interest-tag location" style={{ '--index': 0 }}>{profile.city}</span>
          {profile.interests.map((interest, index) => (
            <span key={index} className="interest-tag" style={{ '--index': index + 1 }}>
              {interest}
            </span>
          ))}
        </div>
      </div>

      <div className="profile-actions">
        <button 
          className="action-btn undo"
          onClick={() => handleAction('skip')}
          aria-label="Назад"
        >
          ↶
        </button>
        <button 
          className="action-btn dislike"
          onClick={() => handleAction('dislike')}
          aria-label="Дизлайк"
        >
          👎
        </button>
        <button 
          className="action-btn like"
          onClick={() => handleAction('like')}
          aria-label="Лайк"
        >
          👍
        </button>
        <button 
          className={`action-btn favorite ${isSaved ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            if (isSaved) {
              unsaveProfile(profile.id)
              setIsSaved(false)
            } else {
              saveProfile(profile.id)
              setIsSaved(true)
            }
            hapticFeedback('impact', 'light')
          }}
          aria-label={isSaved ? "В избранном" : "В избранное"}
        >
          🔖
        </button>
        <button 
          className="action-btn skip"
          onClick={() => handleAction('skip')}
          aria-label="Пропустить"
        >
          ↻
        </button>
      </div>
    </div>
  )
}

export default ProfileCard
