import { useState, useEffect } from 'react'
import { initDb } from './services/db'
import Search from './components/Search'

function App() {
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    initDb().then(() => setDbReady(true));
  }, []);

  if (!dbReady) {
    return <div className="loading">Initializing Database...</div>;
  }

  return (
    <div className="container">
      <header>
        <h1>Omega Membership Manager</h1>
      </header>
      <main>
        <Search />
      </main>
    </div>
  )
}

export default App
