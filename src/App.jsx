import { useState } from 'react'
import TodoApp from './components/TodoApp'
import NotesApp from './components/NotesApp'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('todo')

  return (
    <div className="app">
      <header className="app-header">
        <h1>{activeTab === 'todo' ? 'To-Do List' : 'Notes'}</h1>
        <nav className="tab-nav">
          <button
            className={activeTab === 'todo' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('todo')}
          >
            To-Do
          </button>
          <button
            className={activeTab === 'notes' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('notes')}
          >
            Notes
          </button>
        </nav>
      </header>
      <main className="app-main">
        {activeTab === 'todo' ? <TodoApp /> : <NotesApp />}
      </main>
    </div>
  )
}

export default App
