import './EmptyState.css'

const EmptyState = ({ title, message, actionLabel, onAction }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-illustration">👋</div>
      <h2 className="empty-state-title">{title}</h2>
      <p className="empty-state-message">{message}</p>
      {actionLabel && onAction && (
        <button className="empty-state-button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState
