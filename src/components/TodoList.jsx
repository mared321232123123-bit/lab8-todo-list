import TodoItem from './TodoItem.jsx'

const emptyMessages = {
  all: 'Задач пока нет.',
  active: 'Активных задач нет.',
  completed: 'Выполненных задач нет.',
}

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  if (!todos.length) return <p role="status">{emptyMessages[filter]}</p>

  return <ul className="todo-list">
    {todos.map(todo => <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />)}
  </ul>
}
