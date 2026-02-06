// This component displays the list of saved wins.
// It receives "wins" (the array) and "onDeleteWin" (the delete function) from App.

function WinList({ wins, onDeleteWin }) {
  if (wins.length === 0) {
    return <p className="empty-message">No wins yet. Add your first one above!</p>
  }

  return (
    <ul className="win-list">
      {wins.map(win => (
        <li key={win.id} className="win-item">
          <div className="win-content">
            <span className="win-text">{win.text}</span>
            <span className="win-date">
              {new Date(win.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
          <button
            className="delete-button"
            onClick={() => onDeleteWin(win.id)}
            aria-label="Delete win"
          >
            &times;
          </button>
        </li>
      ))}
    </ul>
  )
}

export default WinList
