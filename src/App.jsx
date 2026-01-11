import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import { initStorage } from './services/storage'
import { initTelegramWebApp, getTelegramUser } from './utils/telegram'
import BottomNavigation from './components/BottomNavigation'
import LoadingSpinner from './components/LoadingSpinner'

const HomePage = lazy(() => import('./pages/HomePage'))
const MatchesPage = lazy(() => import('./pages/MatchesPage'))
const SavedPage = lazy(() => import('./pages/SavedPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const FiltersPage = lazy(() => import('./pages/FiltersPage'))
const ChatPage = lazy(() => import('./pages/ChatPage'))

function AppContent() {
  const location = useLocation()

  useEffect(() => {
    initStorage()
    const tg = initTelegramWebApp()
    
    if (tg) {
      const user = getTelegramUser()
      if (user) {
        const currentUser = {
          id: user.id,
          name: `${user.first_name} ${user.last_name || ''}`.trim() || 'Пользователь',
          age: 25,
          city: 'Москва',
          photo: user.photo_url || '',
          interests: []
        }
        localStorage.setItem('dating_current_user', JSON.stringify(currentUser))
      }
    }
  }, [])

  const showNavigation = !location.pathname.startsWith('/chat') && location.pathname !== '/filters'

  return (
    <div className="app">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/matches" element={<MatchesPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/filters" element={<FiltersPage />} />
          <Route path="/chat/:matchId" element={<ChatPage />} />
        </Routes>
      </Suspense>
      {showNavigation && <BottomNavigation />}
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
