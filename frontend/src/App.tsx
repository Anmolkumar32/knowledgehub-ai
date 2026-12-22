
import { useState } from 'react'

import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ChatAssistant from './components/ChatAssistant'
import Documents from './pages/Documents'
import Settings from './pages/Settings'

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 p-8">
        {activePage === 'dashboard' && <Dashboard />}
        {activePage === 'documents' && <Documents />}
        {activePage === 'assistant' && <ChatAssistant />}
        {activePage === 'settings' && <Settings />}
      </main>
    </div>
  )
}

export default App
