import generateProfiles from './generateProfiles.js'

const STORAGE_KEYS = {
  PROFILES: 'dating_profiles',
  LIKES: 'dating_likes',
  DISLIKES: 'dating_dislikes',
  MATCHES: 'dating_matches',
  SAVED: 'dating_saved',
  CURRENT_USER: 'dating_current_user',
  FILTERS: 'dating_filters',
  MESSAGES: 'dating_messages',
  RATINGS: 'dating_ratings',
  REVIEWS: 'dating_reviews'
}

const mockProfiles = generateProfiles()

export const initStorage = () => {
  if (typeof window === 'undefined') return
  
  // Всегда пересоздаем анкеты при инициализации
  localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(mockProfiles))
  if (!localStorage.getItem(STORAGE_KEYS.LIKES)) {
    localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.DISLIKES)) {
    localStorage.setItem(STORAGE_KEYS.DISLIKES, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.MATCHES)) {
    localStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.SAVED)) {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify([]))
  }
  if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({
      id: 0,
      name: 'Вы',
      age: 25,
      city: 'Москва',
      photo: '',
      interests: [],
      preferredGender: 'female' // 'male' или 'female'
    }))
  }
  if (!localStorage.getItem(STORAGE_KEYS.FILTERS)) {
    localStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify({
      minAge: 18,
      maxAge: 30,
      city: '',
      interests: []
    }))
  }
  if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify({}))
  }
  if (!localStorage.getItem(STORAGE_KEYS.RATINGS)) {
    localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify({}))
  }
  if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify({}))
  }
}

export const getProfiles = () => {
  const profiles = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILES) || '[]')
  const likes = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKES) || '[]')
  const dislikes = JSON.parse(localStorage.getItem(STORAGE_KEYS.DISLIKES) || '[]')
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || '[]')
  const filters = JSON.parse(localStorage.getItem(STORAGE_KEYS.FILTERS) || '{}')
  const currentUser = getCurrentUser()
  
  return profiles.filter(profile => {
    if (likes.includes(profile.id) || dislikes.includes(profile.id)) {
      return false
    }
    
    // Фильтр по полу - показываем только выбранный пол
    if (currentUser.preferredGender === 'female' && profile.gender !== 'female') {
      return false
    }
    if (currentUser.preferredGender === 'male' && profile.gender !== 'male') {
      return false
    }
    
    if (filters.city && profile.city !== filters.city) {
      return false
    }
    
    if (profile.age < filters.minAge || profile.age > filters.maxAge) {
      return false
    }
    
    if (filters.interests && filters.interests.length > 0) {
      const hasCommonInterest = profile.interests.some(interest => 
        filters.interests.includes(interest)
      )
      if (!hasCommonInterest) {
        return false
      }
    }
    
    return true
  })
}

export const likeProfile = (profileId) => {
  const likes = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKES) || '[]')
  if (!likes.includes(profileId)) {
    likes.push(profileId)
    localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(likes))
    
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || '[]')
    if (!saved.includes(profileId)) {
      saved.push(profileId)
      localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(saved))
    }
    
    const profile = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILES) || '[]')
      .find(p => p.id === profileId)
    
    if (profile && Math.random() > 0.5) {
      const matches = JSON.parse(localStorage.getItem(STORAGE_KEYS.MATCHES) || '[]')
      if (!matches.find(m => m.id === profileId)) {
        matches.push(profile)
        localStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify(matches))
      }
    }
  }
}

export const dislikeProfile = (profileId) => {
  const dislikes = JSON.parse(localStorage.getItem(STORAGE_KEYS.DISLIKES) || '[]')
  if (!dislikes.includes(profileId)) {
    dislikes.push(profileId)
    localStorage.setItem(STORAGE_KEYS.DISLIKES, JSON.stringify(dislikes))
  }
}

export const getMatches = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.MATCHES) || '[]')
}

export const getMatchesCount = () => {
  return getMatches().length
}

export const getLikesCount = () => {
  const likes = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKES) || '[]')
  return likes.length
}

export const getSavedCount = () => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || '[]')
  return saved.length
}

export const getSaved = () => {
  const savedIds = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || '[]')
  const profiles = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILES) || '[]')
  return profiles.filter(p => savedIds.includes(p.id))
}

export const saveProfile = (profileId) => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || '[]')
  if (!saved.includes(profileId)) {
    saved.push(profileId)
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(saved))
  }
}

export const unsaveProfile = (profileId) => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || '[]')
  const filtered = saved.filter(id => id !== profileId)
  localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(filtered))
}

export const getFilters = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.FILTERS) || '{}')
}

export const setFilters = (filters) => {
  localStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify(filters))
}

export const getMessages = (matchId) => {
  const messages = JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || '{}')
  return messages[matchId] || []
}

export const sendMessage = (matchId, message) => {
  const messages = JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES) || '{}')
  if (!messages[matchId]) {
    messages[matchId] = []
  }
  messages[matchId].push({
    id: Date.now(),
    text: message,
    sender: 'me',
    timestamp: new Date().toISOString()
  })
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages))
}

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || '{}')
}

export const updateCurrentUser = (userData) => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userData))
}

export const verifyUser = () => {
  const currentUser = getCurrentUser()
  const updatedUser = {
    ...currentUser,
    verified: true
  }
  updateCurrentUser(updatedUser)
  return updatedUser
}

export const getProfileRating = (profileId) => {
  const ratings = JSON.parse(localStorage.getItem(STORAGE_KEYS.RATINGS) || '{}')
  const profileRatings = ratings[profileId] || []
  if (profileRatings.length === 0) return 0
  const sum = profileRatings.reduce((acc, r) => acc + r.rating, 0)
  return Math.round((sum / profileRatings.length) * 10) / 10
}

export const getProfileReviews = (profileId) => {
  const reviews = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '{}')
  return reviews[profileId] || []
}

export const addRating = (profileId, rating) => {
  const ratings = JSON.parse(localStorage.getItem(STORAGE_KEYS.RATINGS) || '{}')
  if (!ratings[profileId]) {
    ratings[profileId] = []
  }
  const currentUser = getCurrentUser()
  ratings[profileId].push({
    userId: currentUser.id,
    rating: rating,
    timestamp: new Date().toISOString()
  })
  localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(ratings))
}

export const addReview = (profileId, reviewText, rating) => {
  const reviews = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '{}')
  if (!reviews[profileId]) {
    reviews[profileId] = []
  }
  const currentUser = getCurrentUser()
  reviews[profileId].push({
    id: Date.now(),
    userId: currentUser.id,
    userName: currentUser.name || 'Аноним',
    text: reviewText,
    rating: rating,
    timestamp: new Date().toISOString()
  })
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews))
  
  if (rating) {
    addRating(profileId, rating)
  }
}
