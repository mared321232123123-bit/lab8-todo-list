import { useEffect, useState } from 'react'
import { readTodos, saveTodos } from './todoStorage.js'

export default function useTodos() {
  const [todos, setTodos] = useState(() => {
    try {
      return readTodos()
    } catch {
      return []
    }
  })
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    try {
      saveTodos(todos)
      setStorageError('')
    } catch {
      setStorageError('Не удалось сохранить задачи в браузере.')
    }
  }, [todos])

  function addTodo(text) {
    const todo = { id: crypto.randomUUID(), text, completed: false }
    setTodos(previous => [...previous, todo])
  }

  function toggleTodo(id) {
    setTodos(previous => previous.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  function deleteTodo(id) {
    setTodos(previous => previous.filter(todo => todo.id !== id))
  }

  function editTodo(id, text) {
    setTodos(previous => previous.map(todo => todo.id === id ? { ...todo, text } : todo))
  }

  return { todos, storageError, addTodo, toggleTodo, deleteTodo, editTodo }
}
