const filters = [
  ['all', 'Все'],
  ['active', 'Активные'],
  ['completed', 'Выполненные'],
]

export function filterTodos(todos, filter) {
  if (filter === 'all') return todos
  return todos.filter(todo => todo.completed === (filter === 'completed'))
}

export default function TodoFilters({ filter, onChange }) {
  return <div className="row" role="group" aria-label="Фильтр задач">
    {filters.map(([value, name]) =>
      <button key={value} type="button" aria-pressed={value === filter} onClick={() => onChange(value)}>
        {name}
      </button>
    )}
  </div>
}
