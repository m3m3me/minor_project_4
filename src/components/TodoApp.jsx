import { useState } from 'react'

const TodoApp = () => {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setTasks([...tasks, { id: Date.now(), text: trimmed, completed: false }])
    setInput('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  return (
    <div className="todo-app">
      <h2>To-Do List</h2>
      <div className="input-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul className="task-list">
        {tasks.length === 0 && <p className="empty-msg">No tasks yet. Add one above!</p>}
        {tasks.map(({ id, text, completed }) => (
          <li key={id} className={completed ? 'completed' : ''}>
            <span className="task-text" onClick={() => toggleTask(id)}>
              {completed ? '✓ ' : '○ '}{text}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      {tasks.length > 0 && (
        <p className="task-count">
          {tasks.filter((t) => t.completed).length} / {tasks.length} completed
        </p>
      )}
    </div>
  )
}

export default TodoApp
