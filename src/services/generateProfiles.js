const cities = [
  'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань',
  'Челябинск', 'Омск', 'Самара', 'Ростов-на-Дону', 'Краснодар'
]

const allInterests = [
  'Плавание', 'Пеший поход', 'Фуд-фотография', 'Чтение книг', 'Йога',
  'Бег', 'Киберспорт', 'Катание на коньках', 'Психология', 'Фотография',
  'Путешествия', 'Кино', 'Музыка', 'Спорт', 'Программирование', 'Книги',
  'Танцы', 'Искусство', 'Кулинария', 'Фитнес', 'Футбол', 'Технологии',
  'Мода', 'Красота', 'Автомобили'
]

const maleNames = [
  'Александр', 'Дмитрий', 'Максим', 'Сергей', 'Андрей', 'Алексей', 'Иван',
  'Михаил', 'Никита', 'Роман', 'Владимир', 'Игорь', 'Павел', 'Константин',
  'Артем', 'Денис', 'Евгений', 'Антон', 'Олег', 'Василий'
]

const femaleNames = [
  'Анна', 'Мария', 'Елена', 'Ольга', 'Татьяна', 'Наталья', 'Ирина',
  'Светлана', 'Екатерина', 'Юлия', 'Анастасия', 'Дарья', 'Евгения',
  'Виктория', 'Полина', 'София', 'Алиса', 'Валерия', 'Кристина', 'Катя'
]

const getRandomElement = (array) => array[Math.floor(Math.random() * array.length)]
const getRandomElements = (array, count) => {
  const shuffled = [...array].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

const generateProfiles = () => {
  const profiles = []
  let id = 1

  cities.forEach(city => {
    // Сначала создаем минимум 2 анкеты для каждого интереса
    allInterests.forEach(interest => {
      for (let i = 0; i < 2; i++) {
        const isMale = Math.random() > 0.5
        const name = isMale 
          ? getRandomElement(maleNames) 
          : getRandomElement(femaleNames)
        
        const age = 18 + Math.floor(Math.random() * 15)
        // Основной интерес + еще 2-4 случайных
        const otherInterests = getRandomElements(
          allInterests.filter(inte => inte !== interest), 
          2 + Math.floor(Math.random() * 3)
        )
        const interests = [interest, ...otherInterests]
        const verified = Math.random() > 0.6
        
        const photoId = Math.floor(Math.random() * 1000) + id
        const genderParam = isMale ? 'male' : 'female'
        const photo = `https://i.pravatar.cc/400?img=${photoId}&gender=${genderParam}`

        const baseRating = 3.5 + Math.random() * 1.5
        profiles.push({
          id: id++,
          name,
          age,
          city,
          photo,
          interests,
          verified,
          gender: isMale ? 'male' : 'female',
          rating: Math.round(baseRating * 10) / 10
        })
      }
    })

    // Добавляем еще случайные анкеты для разнообразия
    for (let i = 0; i < 20; i++) {
      const isMale = Math.random() > 0.5
      const name = isMale 
        ? getRandomElement(maleNames) 
        : getRandomElement(femaleNames)
      
      const age = 18 + Math.floor(Math.random() * 15)
      const interests = getRandomElements(allInterests, 3 + Math.floor(Math.random() * 3))
      const verified = Math.random() > 0.6
      
      const photoId = Math.floor(Math.random() * 1000) + id
      const genderParam = isMale ? 'male' : 'female'
      const photo = `https://i.pravatar.cc/400?img=${photoId}&gender=${genderParam}`

      const baseRating = 3.5 + Math.random() * 1.5
      profiles.push({
        id: id++,
        name,
        age,
        city,
        photo,
        interests,
        verified,
        gender: isMale ? 'male' : 'female',
        rating: Math.round(baseRating * 10) / 10
      })
    }
  })

  return profiles
}

export default generateProfiles
