import { useState } from 'react'

function App() {
  const [notes, setNotes] = useState([])
  const [input, setInput] = useState('')

  const addNote = () => {
    if (input.trim() === '') return
    setNotes([...notes, { id: Date.now(), text: input }])
    setInput('')
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">📝 NoteFlow</h1>

      {/* 输入区域 */}
      <div className="flex gap-2 w-full max-w-lg mb-6">
        <input
          className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="写下你的想法..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addNote()}
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold transition"
          onClick={addNote}
        >
          添加
        </button>
      </div>

      {/* 笔记列表 */}
      <div className="w-full max-w-lg flex flex-col gap-3">
        {notes.length === 0 && (
          <p className="text-center text-gray-400">还没有笔记，写下第一条吧！</p>
        )}
        {notes.map(note => (
          <div
            key={note.id}
            className="bg-white rounded-xl px-5 py-4 shadow flex justify-between items-center"
          >
            <span className="text-gray-700">{note.text}</span>
            <button
              className="text-red-400 hover:text-red-600 text-sm font-medium transition"
              onClick={() => deleteNote(note.id)}
            >
              删除
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
