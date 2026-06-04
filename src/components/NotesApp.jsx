import { useState } from 'react'

const NotesApp = () => {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)

  const saveNote = () => {
    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()
    if (!trimmedTitle && !trimmedContent) return

    if (editingId !== null) {
      setNotes(notes.map((n) => (n.id === editingId ? { ...n, title: trimmedTitle, content: trimmedContent, updatedAt: new Date().toLocaleString() } : n)))
      setEditingId(null)
    } else {
      setNotes([
        { id: Date.now(), title: trimmedTitle, content: trimmedContent, createdAt: new Date().toLocaleString(), updatedAt: null },
        ...notes,
      ])
    }
    setTitle('')
    setContent('')
  }

  const editNote = (id) => {
    const note = notes.find((n) => n.id === id)
    if (!note) return
    setTitle(note.title)
    setContent(note.content)
    setEditingId(id)
  }

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setTitle('')
      setContent('')
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setTitle('')
    setContent('')
  }

  return (
    <div className="notes-app">
      <h2>Notes</h2>
      <div className="note-form">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
        />
        <div className="note-form-actions">
          <button onClick={saveNote}>{editingId !== null ? 'Update' : 'Save'}</button>
          {editingId !== null && <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>}
        </div>
      </div>
      <div className="notes-grid">
        {notes.length === 0 && <p className="empty-msg">No notes yet. Create one above!</p>}
        {notes.map(({ id, title: noteTitle, content: noteContent, createdAt, updatedAt }) => (
          <div key={id} className="note-card">
            <h3>{noteTitle || 'Untitled'}</h3>
            <p>{noteContent}</p>
            <span className="note-date">{updatedAt ? `Edited: ${updatedAt}` : createdAt}</span>
            <div className="note-actions">
              <button onClick={() => editNote(id)}>Edit</button>
              <button className="delete-btn" onClick={() => deleteNote(id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotesApp
