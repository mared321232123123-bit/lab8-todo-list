import { useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoFilters, { filterTodos } from './components/TodoFilters.jsx'
import TodoList from './components/TodoList.jsx'
import useTodos from './useTodos.js'

export default function App() {
  const [filter, setFilter] = useState('all')
  const { todos, storageError, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos()

  return <main className="todo-app">
    <h1>Список задач</h1>
    <section className="panel stack">
      <TodoForm onAdd={addTodo} />
      {storageError && <p className="error" role="alert">{storageError}</p>}
      <TodoFilters filter={filter} onChange={setFilter} />
      <TodoList todos={filterTodos(todos, filter)} filter={filter} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
    </section>
  </main>
}
