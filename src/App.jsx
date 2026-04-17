import { useState } from 'react'
import './App.css'
import Dashboard from './Dashboard'
import DashboardSuggestion1 from './DashboardSuggestion1'
import DashboardSuggestion2 from './DashboardSuggestion2'

const TABS = ['Origin', 'Suggestion 1', 'Suggestion 2']

function PlaceholderTab({ name }) {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-gray-500 text-lg">{name} — coming soon</p>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('Origin')

  return (
    <div className="min-h-screen bg-gray-950 font-sans">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-700 px-6">
        <div className="flex items-center gap-1">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab
                  ? 'border-violet-500 text-white'
                  : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </nav>

      {/* Tab content */}
      {activeTab === 'Origin'      && <Dashboard />}
      {activeTab === 'Suggestion 1' && <DashboardSuggestion1 />}
      {activeTab === 'Suggestion 2' && <DashboardSuggestion2 />}
    </div>
  )
}

export default App
