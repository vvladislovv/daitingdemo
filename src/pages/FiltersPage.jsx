import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getFilters, setFilters } from '../services/storage'
import './FiltersPage.css'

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

const FiltersPage = () => {
  const navigate = useNavigate()
  const [filters, setFiltersState] = useState({
    minAge: 18,
    maxAge: 30,
    city: '',
    interests: []
  })

  useEffect(() => {
    const savedFilters = getFilters()
    setFiltersState(savedFilters)
  }, [])

  const handleAgeChange = (type, value) => {
    setFiltersState(prev => ({
      ...prev,
      [type]: parseInt(value)
    }))
  }

  const handleCityChange = (city) => {
    setFiltersState(prev => ({
      ...prev,
      city: prev.city === city ? '' : city
    }))
  }

  const handleInterestToggle = (interest) => {
    setFiltersState(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleApply = () => {
    setFilters(filters)
    navigate('/')
  }

  const handleReset = () => {
    const defaultFilters = {
      minAge: 18,
      maxAge: 30,
      city: '',
      interests: []
    }
    setFiltersState(defaultFilters)
    setFilters(defaultFilters)
  }

  return (
    <div className="filters-page">
      <div className="filters-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Назад
        </button>
        <h1 className="filters-title">Фильтры</h1>
        <button className="reset-button" onClick={handleReset}>
          Сбросить
        </button>
      </div>

      <div className="filters-content">
        <section className="filter-section">
          <h2 className="section-title">Возраст</h2>
          <div className="age-range">
            <div className="age-input-group">
              <label>От</label>
              <input
                type="number"
                min="18"
                max="100"
                value={filters.minAge}
                onChange={(e) => handleAgeChange('minAge', e.target.value)}
                className="age-input"
              />
            </div>
            <div className="age-input-group">
              <label>До</label>
              <input
                type="number"
                min="18"
                max="100"
                value={filters.maxAge}
                onChange={(e) => handleAgeChange('maxAge', e.target.value)}
                className="age-input"
              />
            </div>
          </div>
        </section>

        <section className="filter-section">
          <h2 className="section-title">Город</h2>
          <div className="city-grid">
            {cities.map(city => (
              <button
                key={city}
                className={`city-tag ${filters.city === city ? 'active' : ''}`}
                onClick={() => handleCityChange(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </section>

        <section className="filter-section">
          <h2 className="section-title">Интересы</h2>
          <div className="interests-grid">
            {allInterests.map(interest => (
              <button
                key={interest}
                className={`interest-tag ${filters.interests.includes(interest) ? 'active' : ''}`}
                onClick={() => handleInterestToggle(interest)}
              >
                {interest}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="filters-footer">
        <button className="apply-button" onClick={handleApply}>
          Применить фильтры
        </button>
      </div>
    </div>
  )
}

export default FiltersPage
