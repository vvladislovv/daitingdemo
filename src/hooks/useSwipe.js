import { useState, useRef, useEffect } from 'react'
import { hapticFeedback } from '../utils/telegram'

export const useSwipe = (onSwipeLeft, onSwipeRight, onSwipeUp) => {
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const minSwipeDistance = 80

  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.touches[0].clientX)
    setIsDragging(true)
    hapticFeedback('selection')
  }

  const onTouchMove = (e) => {
    if (!touchStart) return
    
    const currentX = e.touches[0].clientX
    const currentY = e.touches[0].clientY
    const startX = touchStart
    
    const diffX = currentX - startX
    const diffY = currentY - (e.touches[0].clientY || 0)
    
    setOffset({ x: diffX, y: diffY })
  }

  const onTouchEnd = (e) => {
    const endX = e?.changedTouches?.[0]?.clientX
    setTouchEnd(endX)
    
    if (!touchStart || !endX) {
      setIsDragging(false)
      setOffset({ x: 0, y: 0 })
      return
    }

    const distance = touchStart - endX
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    const isUpSwipe = Math.abs(offset.y) > minSwipeDistance && offset.y < 0

    if (isLeftSwipe) {
      hapticFeedback('impact', 'medium')
      onSwipeLeft()
    } else if (isRightSwipe) {
      hapticFeedback('impact', 'medium')
      onSwipeRight()
    } else if (isUpSwipe && onSwipeUp) {
      hapticFeedback('impact', 'light')
      onSwipeUp()
    }

    setTimeout(() => {
      setIsDragging(false)
      setOffset({ x: 0, y: 0 })
      setTouchStart(null)
      setTouchEnd(null)
    }, 100)
  }

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    card.addEventListener('touchstart', onTouchStart, { passive: true })
    card.addEventListener('touchmove', onTouchMove, { passive: true })
    card.addEventListener('touchend', onTouchEnd, { passive: true })

    return () => {
      card.removeEventListener('touchstart', onTouchStart)
      card.removeEventListener('touchmove', onTouchMove)
      card.removeEventListener('touchend', onTouchEnd)
    }
  }, [touchStart, offset])

  return {
    cardRef,
    isDragging,
    offset
  }
}
