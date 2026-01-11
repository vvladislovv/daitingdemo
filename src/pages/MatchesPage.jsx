import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMatches } from '../services/storage'
import EmptyState from '../components/EmptyState'
import ReviewModal from '../components/ReviewModal'
import './MatchesPage.css'

const MatchesPage = () => {
  const [matches, setMatches] = useState([])
  const [reviewModalOpen, setReviewModalOpen] = useState(false)
  const [selectedMatch, setSelectedMatch] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const matchesList = getMatches()
    setMatches(matchesList)
  }, [])

  const handleChat = (matchId) => {
    navigate(`/chat/${matchId}`)
  }

  const handleReviewClick = (e, match) => {
    e.stopPropagation()
    setSelectedMatch(match)
    setReviewModalOpen(true)
  }

  const handleReviewAdded = () => {
    const matchesList = getMatches()
    setMatches(matchesList)
  }

  if (matches.length === 0) {
    return (
      <div className="matches-page">
        <div className="matches-header">
          <h1 className="matches-title">Лайки</h1>
        </div>
        <EmptyState
          title="Пока нет мэтчей"
          message="Лайкайте профили, чтобы найти взаимные симпатии!"
          actionLabel="Начать поиск"
          onAction={() => navigate('/')}
        />
      </div>
    )
  }

  return (
    <div className="matches-page">
      <div className="matches-header">
        <h1 className="matches-title">Лайки</h1>
      </div>
      
      <div className="matches-grid">
        {matches.map(match => (
          <div key={match.id} className="match-card" onClick={() => handleChat(match.id)}>
            <div className="match-image-container">
              <img 
                src={match.photo} 
                alt={match.name}
                className="match-image"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200x200?text=' + match.name
                }}
              />
              {match.verified && (
                <div className="verified-badge-small">✓</div>
              )}
            </div>
            <div className="match-info">
              <h3 className="match-name">{match.name}, {match.age}</h3>
              <p className="match-city">{match.city}</p>
            </div>
            <div className="match-actions">
              <button 
                className="review-button"
                onClick={(e) => handleReviewClick(e, match)}
                aria-label="Оставить отзыв"
              >
                ⭐
              </button>
              <div className="match-arrow">→</div>
            </div>
          </div>
        ))}
      </div>

      {selectedMatch && (
        <ReviewModal
          isOpen={reviewModalOpen}
          onClose={() => {
            setReviewModalOpen(false)
            setSelectedMatch(null)
          }}
          profileId={selectedMatch.id}
          profileName={selectedMatch.name}
          onReviewAdded={handleReviewAdded}
        />
      )}
    </div>
  )
}

export default MatchesPage
