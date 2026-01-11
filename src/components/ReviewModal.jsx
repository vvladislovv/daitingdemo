import { useState } from 'react'
import { addReview } from '../services/storage'
import { hapticFeedback } from '../utils/telegram'
import './ReviewModal.css'

const ReviewModal = ({ isOpen, onClose, profileId, profileName, onReviewAdded }) => {
  const [rating, setRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [hoveredRating, setHoveredRating] = useState(0)

  if (!isOpen) return null

  const handleSubmit = () => {
    if (rating > 0) {
      hapticFeedback('impact', 'medium')
      addReview(profileId, reviewText, rating)
      if (onReviewAdded) {
        onReviewAdded()
      }
      setRating(0)
      setReviewText('')
      onClose()
    }
  }

  return (
    <div className="review-modal-overlay" onClick={onClose}>
      <div className="review-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="review-modal-header">
          <h2>Оставить отзыв</h2>
          <button className="review-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="review-modal-body">
          <div className="review-profile-info">
            <p>Профиль: <strong>{profileName}</strong></p>
          </div>

          <div className="review-rating-section">
            <label className="review-label">Оценка</label>
            <div className="review-stars-container">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className="review-star-btn"
                  onClick={() => {
                    setRating(star)
                    hapticFeedback('selection')
                  }}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                >
                  {star <= (hoveredRating || rating) ? '★' : '☆'}
                </button>
              ))}
            </div>
          </div>

          <div className="review-text-section">
            <label className="review-label">Отзыв (необязательно)</label>
            <textarea
              className="review-textarea"
              placeholder="Напишите ваш отзыв..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <div className="review-modal-footer">
          <button className="review-modal-cancel" onClick={onClose}>
            Отмена
          </button>
          <button 
            className="review-modal-submit" 
            onClick={handleSubmit}
            disabled={rating === 0}
          >
            Отправить
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReviewModal
