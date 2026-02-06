import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import WinForm from './components/WinForm'
import WinList from './components/WinList'
import './App.css'

// This is the main component — it manages all the data (state) for the app.
// CHANGED IN SESSION 2: Data now comes from Supabase instead of localStorage.

function App() {
  const [wins, setWins] = useState([])
  const [loading, setLoading] = useState(true)

  // Load wins from Supabase when the app first starts.
  // This replaces the old localStorage.getItem() logic.
  useEffect(() => {
    async function fetchWins() {
      const { data, error } = await supabase
        .from('wins')                    // which table to read from
        .select('*')                     // get all columns
        .order('created_at', { ascending: false })  // newest first

      if (error) {
        console.error('Error loading wins:', error)
      } else {
        setWins(data)
      }
      setLoading(false)
    }

    fetchWins()
  }, [])  // empty array = run once on startup

  // Called when the user submits a new win.
  // Now inserts a row into the Supabase database instead of updating localStorage.
  async function addWin(text) {
    const { data, error } = await supabase
      .from('wins')                      // which table to write to
      .insert({ text })                  // insert a row with this text
      .select()                          // return the inserted row so we have the id and date

    if (error) {
      console.error('Error saving win:', error)
      return
    }

    // Add the new win to the top of the list in our local state
    setWins([data[0], ...wins])
  }

  // Called when the user clicks delete on a win.
  // Now deletes the row from Supabase.
  async function deleteWin(id) {
    const { error } = await supabase
      .from('wins')
      .delete()
      .eq('id', id)                      // only delete the row with this id

    if (error) {
      console.error('Error deleting win:', error)
      return
    }

    setWins(wins.filter(win => win.id !== id))
  }

  return (
    <div className="app">
      <h1>Daily Win Logger</h1>
      <p className="subtitle">What went well today?</p>
      <WinForm onAddWin={addWin} />
      {loading ? (
        <p className="empty-message">Loading your wins...</p>
      ) : (
        <WinList wins={wins} onDeleteWin={deleteWin} />
      )}
    </div>
  )
}

export default App
