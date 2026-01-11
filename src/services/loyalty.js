const STORAGE_KEY = 'dating_loyalty_points'

export const getLoyaltyPoints = () => {
  const points = localStorage.getItem(STORAGE_KEY)
  return points ? parseInt(points) : 0
}

export const addLoyaltyPoints = (amount, reason = '') => {
  const current = getLoyaltyPoints()
  const newTotal = current + amount
  localStorage.setItem(STORAGE_KEY, newTotal.toString())
  
  const history = getLoyaltyHistory()
  history.unshift({
    id: Date.now(),
    amount,
    reason,
    timestamp: new Date().toISOString()
  })
  localStorage.setItem('dating_loyalty_history', JSON.stringify(history.slice(0, 50)))
  
  return newTotal
}

export const getLoyaltyHistory = () => {
  const history = localStorage.getItem('dating_loyalty_history')
  return history ? JSON.parse(history) : []
}

export const calculatePointsForAction = (action) => {
  const pointsMap = {
    like: 1,
    match: 10,
    message: 2,
    daily_login: 5,
    profile_complete: 20,
    verify: 15
  }
  return pointsMap[action] || 0
}
