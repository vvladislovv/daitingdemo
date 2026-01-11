import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMatches, getMessages, sendMessage } from '../services/storage'
import { addLoyaltyPoints, calculatePointsForAction } from '../services/loyalty'
import './ChatPage.css'

const ChatPage = () => {
  const { matchId } = useParams()
  const navigate = useNavigate()
  const [match, setMatch] = useState(null)
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    const matches = getMatches()
    const foundMatch = matches.find(m => m.id === parseInt(matchId))
    if (foundMatch) {
      setMatch(foundMatch)
      const chatMessages = getMessages(parseInt(matchId))
      setMessages(chatMessages)
    } else {
      navigate('/matches')
    }
  }, [matchId, navigate])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (inputValue.trim()) {
      sendMessage(parseInt(matchId), inputValue.trim())
      addLoyaltyPoints(calculatePointsForAction('message'), 'Отправлено сообщение')
      const updatedMessages = getMessages(parseInt(matchId))
      setMessages(updatedMessages)
      setInputValue('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!match) {
    return null
  }

  return (
    <div className="chat-page">
      <div className="chat-header">
        <button className="back-button" onClick={() => navigate('/matches')}>
          ←
        </button>
        <div className="chat-header-info">
          <img 
            src={match.photo} 
            alt={match.name}
            className="chat-header-avatar"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/40x40?text=' + match.name
            }}
          />
          <div>
            <h2 className="chat-header-name">{match.name}</h2>
            <p className="chat-header-status">В сети</p>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p>Начните общение с {match.name}!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.sender === 'me' ? 'message-sent' : 'message-received'}`}
            >
              <div className="message-bubble">
                <p className="message-text">{message.text}</p>
                <span className="message-time">
                  {new Date(message.timestamp).toLocaleTimeString('ru-RU', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          placeholder="Написать сообщение..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="send-button" onClick={handleSend} disabled={!inputValue.trim()}>
          ➤
        </button>
      </div>
    </div>
  )
}

export default ChatPage
