import React from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  const [health, setHealth] = React.useState(null)

  React.useEffect(() => {
    fetch('/api/health').then(r => r.json()).then(setHealth).catch(() => setHealth({ ok: false }))
  }, [])

  return (
    <div style={{ padding: 24 }}>
      <h1>Better Bets – MasterBaser (A)</h1>
      <p>Frontend is running. API health: {health ? JSON.stringify(health) : 'loading...'}</p>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
