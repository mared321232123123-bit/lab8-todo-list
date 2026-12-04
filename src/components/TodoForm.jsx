import { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
  }

  return <form className="stack" onSubmit={handleSubmit}>
    <label htmlFor="todo-title">Новая задача</label>
    <div className="row todo-controls">
      <input id="todo-title" value={text} onChange={event => setText(event.target.value)} />
      <button>Добавить</button>
    </div>
  </form>
}
