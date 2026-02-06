import { useState } from 'react'

// This component handles the text input and Save button.
// It receives "onAddWin" as a prop — that's the addWin function from App.

function WinForm({ onAddWin }) {
  // Local state just for what's currently typed in the input box
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()          // Prevent the page from refreshing on form submit
    if (text.trim() === '') return  // Don't save empty wins
    onAddWin(text.trim())       // Send the win up to App
    setText('')                  // Clear the input box
  }

  return (
    <form className="win-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="I accomplished..."
        className="win-input"
      />
      <button type="submit" className="win-button">Save Win</button>
    </form>
  )
}

export default WinForm
