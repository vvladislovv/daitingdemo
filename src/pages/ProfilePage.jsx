import { useState, useEffect } from 'react'
import { getCurrentUser, getMatchesCount, getLikesCount, verifyUser } from '../services/storage'
import { getLoyaltyPoints, getLoyaltyHistory, addLoyaltyPoints, calculatePointsForAction } from '../services/loyalty'
import EditProfileModal from '../components/EditProfileModal'
import { hapticFeedback } from '../utils/telegram'
import './ProfilePage.css'

const ProfilePage = () => {
  const [user, setUser] = useState(null)
  const [points, setPoints] = useState(0)
  const [matchesCount, setMatchesCount] = useState(0)
  const [likesCount, setLikesCount] = useState(0)
  const [history, setHistory] = useState([])
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const loadUserData = () => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    setPoints(getLoyaltyPoints())
    setMatchesCount(getMatchesCount())
    setLikesCount(getLikesCount())
    setHistory(getLoyaltyHistory().slice(0, 10))
  }

  useEffect(() => {
    loadUserData()
    
    const handleFocus = () => {
      loadUserData()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  if (!user) {
    return null
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1 className="profile-title">Профиль</h1>
      </div>

      <div className="profile-content">
        <div className="profile-avatar-section">
          <div className="profile-avatar-container">
            {user.photo ? (
              <img 
                src={user.photo} 
                alt={user.name}
                className="profile-avatar"
              />
            ) : (
              <div className="profile-avatar-placeholder">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            {user.verified && (
              <div className="verified-badge-profile">✓</div>
            )}
          </div>
          <h2 className="profile-user-name">{user.name}</h2>
          <p className="profile-user-age">{user.age} лет</p>
          <p className="profile-user-city">{user.city}</p>
          {!user.verified && (
            <button 
              className="verify-button"
              onClick={() => {
                hapticFeedback('impact', 'medium')
                const verifiedUser = verifyUser()
                addLoyaltyPoints(calculatePointsForAction('verify'), 'Верификация профиля')
                setUser(verifiedUser)
                loadUserData()
              }}
            >
              ✓ Пройти верификацию
            </button>
          )}
        </div>

        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-value">{points}</div>
            <div className="stat-label">Бонусы</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{matchesCount}</div>
            <div className="stat-label">Мэтчи</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{likesCount}</div>
            <div className="stat-label">Лайки</div>
          </div>
        </div>

        {points > 0 && history.length > 0 && (
          <div className="profile-section">
            <h3 className="section-title">История бонусов</h3>
            <div className="loyalty-history">
              {history.map(item => (
                <div key={item.id} className="loyalty-item">
                  <div className="loyalty-info">
                    <span className="loyalty-reason">{item.reason || 'Активность'}</span>
                    <span className="loyalty-date">
                      {new Date(item.timestamp).toLocaleDateString('ru-RU', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <span className="loyalty-points">+{item.amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="profile-section">
          <h3 className="section-title">Интересы</h3>
          {user.interests && user.interests.length > 0 ? (
            <div className="profile-interests">
              {user.interests.map((interest, index) => (
                <span key={index} className="interest-tag">
                  {interest}
                </span>
              ))}
            </div>
          ) : (
            <p className="empty-interests">Добавьте свои интересы в настройках</p>
          )}
        </div>

        <div className="profile-actions">
          <button 
            className="profile-action-btn"
            onClick={() => setIsEditModalOpen(true)}
          >
            ✏️ Редактировать профиль
          </button>
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={(updatedUser) => {
          setUser(updatedUser)
          loadUserData()
          // Перенаправляем на главную для обновления списка профилей
          setTimeout(() => {
            window.location.href = '/'
          }, 500)
        }}
      />
    </div>
  )
}

export default ProfilePage
