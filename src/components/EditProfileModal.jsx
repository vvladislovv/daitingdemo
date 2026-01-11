import { useState, useEffect } from 'react'
import { getCurrentUser, updateCurrentUser } from '../services/storage'
import { hapticFeedback } from '../utils/telegram'
import './EditProfileModal.css'

const allInterests = [
  'Плавание', 'Пеший поход', 'Фуд-фотография', 'Чтение книг', 'Йога',
  'Бег', 'Киберспорт', 'Катание на коньках', 'Психология', 'Фотография',
  'Путешествия', 'Кино', 'Музыка', 'Спорт', 'Программирование', 'Книги',
  'Танцы', 'Искусство', 'Кулинария', 'Фитнес', 'Футбол', 'Технологии',
  'Мода', 'Красота', 'Автомобили'
]

const cities = [
  'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань',
  'Челябинск', 'Омск', 'Самара', 'Ростов-на-Дону', 'Краснодар'
]

const EditProfileModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    city: '',
    interests: [],
    preferredGender: 'female'
  })

  useEffect(() => {
    if (isOpen) {
      const currentUser = getCurrentUser()
      setFormData({
        name: currentUser.name || '',
        age: currentUser.age || 25,
        city: currentUser.city || '',
        interests: currentUser.interests || [],
        preferredGender: currentUser.preferredGender || 'female'
      })
    }
  }, [isOpen])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
    hapticFeedback('selection')
  }

  const handleCityChange = (city) => {
    setFormData(prev => ({
      ...prev,
      city: prev.city === city ? '' : city
    }))
    hapticFeedback('selection')
  }

  const handleSave = () => {
    hapticFeedback('impact', 'medium')
    const updatedUser = {
      ...getCurrentUser(),
      ...formData
    }
    updateCurrentUser(updatedUser)
    onSave(updatedUser)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="edit-modal-overlay" onClick={onClose}>
      <div className="edit-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="edit-modal-header">
          <h2 className="edit-modal-title">Редактировать профиль</h2>
          <button className="edit-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="edit-modal-body">
          <div className="edit-field">
            <label className="edit-label">Имя</label>
            <input
              type="text"
              className="edit-input"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Введите ваше имя"
            />
          </div>

          <div className="edit-field">
            <label className="edit-label">Возраст</label>
            <input
              type="number"
              className="edit-input"
              value={formData.age}
              onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 18)}
              min="18"
              max="100"
              placeholder="18"
            />
          </div>

          <div className="edit-field">
            <label className="edit-label">Город</label>
            <div className="edit-city-grid">
              {cities.map(city => (
                <button
                  key={city}
                  className={`edit-city-tag ${formData.city === city ? 'active' : ''}`}
                  onClick={() => handleCityChange(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="edit-field">
            <label className="edit-label">Показывать</label>
            <div className="edit-gender-options">
              <button
                className={`edit-gender-btn ${formData.preferredGender === 'female' ? 'active' : ''}`}
                onClick={() => {
                  handleInputChange('preferredGender', 'female')
                  hapticFeedback('selection')
                }}
              >
                👩 Только девушки
              </button>
              <button
                className={`edit-gender-btn ${formData.preferredGender === 'male' ? 'active' : ''}`}
                onClick={() => {
                  handleInputChange('preferredGender', 'male')
                  hapticFeedback('selection')
                }}
              >
                👨 Только парни
              </button>
            </div>
          </div>

          <div className="edit-field">
            <label className="edit-label">Интересы</label>
            <div className="edit-interests-grid">
              {allInterests.map(interest => (
                <button
                  key={interest}
                  className={`edit-interest-tag ${formData.interests.includes(interest) ? 'active' : ''}`}
                  onClick={() => handleInterestToggle(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="edit-modal-footer">
          <button className="edit-modal-cancel" onClick={onClose}>
            Отмена
          </button>
          <button className="edit-modal-save" onClick={handleSave}>
            Сохранить
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditProfileModal
