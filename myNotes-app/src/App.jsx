import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [notes, setNotes] = useState([]);

  function handleTitle(e) {
    setTitle(e.target.value)
  }
  function handleDesc(e) {
    setDesc(e.target.value)
  }

  function handleAddNote() {
    if (title.trim() === "") {
      alert('enter your notes title');
      return
    }

    const newNote = {
      id: Date.now(),
      title: title,
      description: desc
    };

    setNotes([
      newNote,
      ...notes
    ])

    setTitle('');
    setDesc('');
  }



  return (

    <div className='main-container'>
      <div>
        <h1>My Notes</h1>
        <p>Enter your thoughts</p>

        <input
          type="text"
          value={title}
          placeholder='enter your notes title'
          id='note-title'
          onChange={handleTitle}
        />

        <input
          type="text"
          value={desc}
          placeholder='Enter your notes description'
          id='note-desc'
          onChange={handleDesc}
        />

        <button
          onClick={handleAddNote}>
          + Add Note
        </button>

        <h3>Your Notes <span>({notes.length})</span> </h3>
      </div>
      {notes.map((note) => (
        <div key={note.id}>
          <h2>{note.title}</h2>
          <p> {note.description} </p>
        </div>
      ))}
    </div>

  )
}

export default App