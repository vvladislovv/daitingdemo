import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import EmptyState from '../components/EmptyState'
import { getProfiles, likeProfile, dislikeProfile, getMatches } from '../services/storage'
import { addLoyaltyPoints, calculatePointsForAction } from '../services/loyalty'
import './HomePage.css'

const HomePage = () => {
  const [profiles, setProfiles] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const navigate = useNavigate()

  const loadProfiles = () => {
    const availableProfiles = getProfiles()
    setProfiles(availableProfiles)
    if (currentIndex >= availableProfiles.length) {
      setCurrentIndex(0)
    }
  }

  useEffect(() => {
    loadProfiles()
  }, [])
  
  useEffect(() => {
    // Обновляем профили при изменении настроек
    const handleFocus = () => {
      loadProfiles()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  const handleLike = () => {
    if (profiles[currentIndex]) {
      likeProfile(profiles[currentIndex].id)
      addLoyaltyPoints(calculatePointsForAction('like'), 'Лайк профиля')
      
      const matches = getMatches()
      const isMatch = matches.some(m => m.id === profiles[currentIndex].id)
      if (isMatch) {
        addLoyaltyPoints(calculatePointsForAction('match'), 'Взаимная симпатия!')
      }
      
      nextProfile()
    }
  }

  const handleDislike = () => {
    if (profiles[currentIndex]) {
      dislikeProfile(profiles[currentIndex].id)
      nextProfile()
    }
  }

  const handleSkip = () => {
    nextProfile()
  }

  const nextProfile = () => {
    if (currentIndex < profiles.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      const newProfiles = getProfiles()
      if (newProfiles.length > 0) {
        setProfiles(newProfiles)
        setCurrentIndex(0)
      } else {
        setProfiles([])
        setCurrentIndex(0)
      }
    }
  }

  const handleFilters = () => {
    navigate('/filters')
  }

  if (profiles.length === 0) {
    return (
      <div className="home-page">
        <div className="home-header">
          <h1 className="home-title">Знакомства</h1>
          <button className="filter-button" onClick={handleFilters}>
            🔍 Фильтры
          </button>
        </div>
        <EmptyState
          title="Нет доступных профилей"
          message="Попробуйте изменить фильтры или загляните позже"
          actionLabel="Настроить фильтры"
          onAction={handleFilters}
        />
      </div>
    )
  }

  const currentProfile = profiles[currentIndex]

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title">Знакомства</h1>
        <button className="filter-button" onClick={handleFilters}>
          🔍 Фильтры
        </button>
      </div>
      
      <div className="profiles-container">
        {currentProfile && (
          <ProfileCard
            key={currentProfile.id}
            profile={currentProfile}
            onLike={handleLike}
            onDislike={handleDislike}
            onSkip={handleSkip}
          />
        )}
      </div>
    </div>
  )
}

export default HomePage
