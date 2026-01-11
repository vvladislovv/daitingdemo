import { useLocation, useNavigate } from 'react-router-dom'
import './BottomNavigation.css'

const BottomNavigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { path: '/', icon: '💬', label: 'Сообщения' },
    { path: '/matches', icon: '❤️', label: 'Лайки' },
    { path: '/saved', icon: '🔖', label: 'Избранное' },
    { path: '/profile', icon: '👤', label: 'Профиль' }
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <nav className="bottom-navigation">
      {navItems.map((item) => (
        <button
          key={item.path}
          className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

export default BottomNavigation
