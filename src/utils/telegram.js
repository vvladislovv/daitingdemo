export const initTelegramWebApp = () => {
  if (window.Telegram?.WebApp) {
    const tg = window.Telegram.WebApp
    tg.ready()
    tg.expand()
    
    tg.setHeaderColor('#4A90E2')
    tg.setBackgroundColor('#FFFFFF')
    
    return tg
  }
  return null
}

export const getTelegramUser = () => {
  if (window.Telegram?.WebApp?.initDataUnsafe?.user) {
    return window.Telegram.WebApp.initDataUnsafe.user
  }
  return null
}

export const showTelegramAlert = (message) => {
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.showAlert(message)
  } else {
    alert(message)
  }
}

export const showTelegramConfirm = (message, callback) => {
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.showConfirm(message, callback)
  } else {
    if (confirm(message)) {
      callback(true)
    }
  }
}

export const hapticFeedback = (type = 'impact', style = 'medium') => {
  if (window.Telegram?.WebApp?.HapticFeedback) {
    const haptic = window.Telegram.WebApp.HapticFeedback
    if (type === 'impact') {
      haptic.impactOccurred(style)
    } else if (type === 'notification') {
      haptic.notificationOccurred(style)
    } else if (type === 'selection') {
      haptic.selectionChanged()
    }
  }
}
