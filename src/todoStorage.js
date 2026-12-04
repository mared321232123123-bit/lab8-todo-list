const storageKey = 'todos'

export function readTodos() {
  const saved = localStorage.getItem(storageKey)
  const todos = saved === null ? [] : JSON.parse(saved)
  if (!Array.isArray(todos)) return []
  return todos.filter(todo => todo && (typeof todo.id === 'number' || typeof todo.id === 'string') &&
    typeof todo.text === 'string' && typeof todo.completed === 'boolean')
}

export function saveTodos(todos) {
  localStorage.setItem(storageKey, JSON.stringify(todos))
}
