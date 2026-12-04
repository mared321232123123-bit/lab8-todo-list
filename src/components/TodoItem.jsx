import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [draft, setDraft] = useState(null)

  function handleSave(event) {
    event.preventDefault()
    if (!draft.trim()) return
    onEdit(todo.id, draft.trim())
    setDraft(null)
  }

  return <li className="todo-item">
    {draft === null ? <div className="row">
      <label className={todo.completed ? 'todo-completed' : ''}>
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
        <span onDoubleClick={() => setDraft(todo.text)}>{todo.text}</span>
      </label>
      <button type="button" className="secondary" onClick={() => setDraft(todo.text)}>Изменить</button>
      <button type="button" className="secondary" onClick={() => onDelete(todo.id)}>Удалить</button>
    </div> : <form className="row todo-controls" onSubmit={handleSave}>
      <input aria-label="Название задачи" value={draft} onChange={event => setDraft(event.target.value)} />
      <button disabled={!draft.trim()}>Сохранить</button>
      <button type="button" className="secondary" onClick={() => setDraft(null)}>Отмена</button>
    </form>}
  </li>
}
