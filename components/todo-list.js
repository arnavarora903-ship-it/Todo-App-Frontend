import styles from '../styles/todo-list.module.css'
import { useState, useEffect, useRef } from 'react'
import { debounce } from 'lodash'
import ToDo from './todo'
import EstateIntro from './estate-intro'
import FolioStats from './folio-stats'

export default function ToDoList() {
  const [todos, setTodos] = useState([])
  const [todoMeta, setTodoMeta] = useState({})
  const [mainInput, setMainInput] = useState('')
  const [filter, setFilter] = useState()
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const didFetchRef = useRef(false)
  const debouncedUpdateRef = useRef(null)
  
  useEffect(() => {
    if (didFetchRef.current === false) {
      didFetchRef.current = true
      fetchTodos()
    }
  }, [])

  useEffect(() => {
    const cachedMeta = window.localStorage.getItem('todo-meta')
    if (cachedMeta) {
      try {
        setTodoMeta(JSON.parse(cachedMeta))
      } catch (error) {
        setTodoMeta({})
      }
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('todo-meta', JSON.stringify(todoMeta))
  }, [todoMeta])

  async function fetchTodos(completed) {
    let path = '/todos'
    if (completed !== undefined) {
      path = `/todos?completed=${completed}`
    }
    try {
      setIsLoading(true)
      setErrorMessage('')
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path)
      const json = await res.json()
      setTodos(json)
    } catch (error) {
      setErrorMessage('Unable to load tasks right now.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    debouncedUpdateRef.current = debounce((todo) => updateTodo(todo), 500)

    return () => {
      debouncedUpdateRef.current.cancel()
    }
  }, [])

  function handleToDoChange(e, id) {
    const target = e.target
    const value = target.type === 'checkbox' ? target.checked : target.value
    const name = target.name
    const copy = [...todos]
    const idx = todos.findIndex((todo) => todo.id === id)
    const changedToDo = {
      ...todos[idx],
      [name]: value
    }
    copy[idx] = changedToDo
    if (debouncedUpdateRef.current) {
      debouncedUpdateRef.current(changedToDo)
    }
    setTodos(copy)
  }

  async function updateTodo(todo) {
    const data = {
      name: todo.name,
      completed: todo.completed
    }
    await fetch(process.env.NEXT_PUBLIC_API_URL + `/todos/${todo.id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

  async function addToDo(name) {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + `/todos/`, {
      method: 'POST',
      body: JSON.stringify({
        name: name,
        completed: false
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    })
    if (res.ok) {
      const json = await res.json();
      const copy = [...todos, json]
      setTodos(copy)
    }
  }

  async function handleDeleteToDo(id) {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + `/todos/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    if (res.ok) {
      const idx = todos.findIndex((todo) => todo.id === id)
      const copy = [...todos]
      copy.splice(idx, 1)
      setTodos(copy)
      setTodoMeta((previous) => {
        const copyMeta = { ...previous }
        delete copyMeta[id]
        return copyMeta
      })
    }
  }

  function handleMetaChange(id, changes) {
    setTodoMeta((previous) => ({
      ...previous,
      [id]: {
        priority: 'standard',
        dueDate: '',
        ...previous[id],
        ...changes
      }
    }))
  }

  function handleMainInputChange(e) {
    setMainInput(e.target.value)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      if (mainInput.trim().length > 0) {
        addToDo(mainInput.trim())
        setMainInput('')
      }
    }
  }

  function handleAddClick() {
    if (mainInput.trim().length > 0) {
      addToDo(mainInput.trim())
      setMainInput('')
    }
  }

  function handleFilterChange(value) {
    setFilter(value)
    fetchTodos(value)
  }

  return (
    <section className={styles.container}>
      <EstateIntro />
      <FolioStats todos={todos} todoMeta={todoMeta} />
      <div className={styles.mainInputContainer}>
        <input
          className={styles.mainInput}
          placeholder="Record a new obligation..."
          value={mainInput}
          onChange={(e) => handleMainInputChange(e)}
          onKeyDown={handleKeyDown}
        />
        <button className={styles.addBtn} onClick={handleAddClick}>Add</button>
      </div>
      {isLoading && (
        <div className={styles.message}>Loading ledger...</div>
      )}
      {!isLoading && errorMessage && (
        <div className={styles.errorMessage}>{errorMessage}</div>
      )}
      {!isLoading && !errorMessage && todos.length === 0 && (
        <div className={styles.message}>No entries yet. Add your first task above.</div>
      )}
      {!isLoading && !errorMessage && todos.length > 0 && (
        <div className={styles.todoCollection}>
          {todos.map((todo, index) => (
            <ToDo
              key={todo.id}
              todo={todo}
              meta={todoMeta[todo.id] || { priority: 'standard', dueDate: '' }}
              onDelete={handleDeleteToDo}
              onChange={handleToDoChange}
              onMetaChange={handleMetaChange}
              rowIndex={index}
            />
          ))}
        </div>
      )}
      <div className={styles.filters}>
        <button className={`${styles.filterBtn} ${filter === undefined ? styles.filterActive : ''}`} onClick={() => handleFilterChange()}>All</button>
        <button className={`${styles.filterBtn} ${filter === false ? styles.filterActive : ''}`} onClick={() => handleFilterChange(false)}>Active</button>
        <button className={`${styles.filterBtn} ${filter === true ? styles.filterActive : ''}`} onClick={() => handleFilterChange(true)}>Completed</button>
      </div>
    </section>
  )
}
