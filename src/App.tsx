import { useEffect, useState } from 'react'
import { initDb } from './services/db'
import { Dashboard } from './components/Dashboard'
import { MemberList } from './components/MemberList'

function App() {
  const [view, setView] = useState<'dashboard' | 'members'>('dashboard');

  useEffect(() => {
    initDb().catch(console.error);
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Omega Membership Manager</h1>
        <nav>
          <button onClick={() => setView('dashboard')}>Dashboard</button>
          <button onClick={() => setView('members')}>Members</button>
        </nav>
      </header>

      <main>
        {view === 'dashboard' ? <Dashboard /> : <MemberList />}
      </main>
    </div>
  )
}

export default App
