import { useState, useEffect, useRef } from 'react'

const FILTERS = ['All', 'Active', 'Completed']

function useTodos() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todos') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos(prev => [...prev, { id: Date.now(), text: trimmed, completed: false }])
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const editTodo = (id, text) => {
    const trimmed = text.trim()
    if (!trimmed) {
      deleteTodo(id)
      return
    }
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: trimmed } : t))
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  const toggleAll = () => {
    const allDone = todos.every(t => t.completed)
    setTodos(prev => prev.map(t => ({ ...t, completed: !allDone })))
  }

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, toggleAll }
}

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const handleDoubleClick = () => {
    setEditing(true)
    setEditText(todo.text)
  }

  const handleBlur = () => {
    setEditing(false)
    onEdit(todo.id, editText)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setEditing(false)
      onEdit(todo.id, editText)
    } else if (e.key === 'Escape') {
      setEditing(false)
      setEditText(todo.text)
    }
  }

  return (
    <li style={styles.item}>
      {editing ? (
        <input
          ref={inputRef}
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          style={styles.editInput}
        />
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            style={styles.checkbox}
          />
          <span
            onDoubleClick={handleDoubleClick}
            style={{
              ...styles.label,
              ...(todo.completed ? styles.completed : {}),
            }}
          >
            {todo.text}
          </span>
          <button
            onClick={() => onDelete(todo.id)}
            style={styles.deleteBtn}
            aria-label="Delete todo"
          >
            ×
          </button>
        </>
      )}
    </li>
  )
}

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, toggleAll } = useTodos()
  const [filter, setFilter] = useState('All')
  const [newText, setNewText] = useState('')

  const filtered = todos.filter(t => {
    if (filter === 'Active') return !t.completed
    if (filter === 'Completed') return t.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  const handleSubmit = (e) => {
    e.preventDefault()
    addTodo(newText)
    setNewText('')
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>todos</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          {todos.length > 0 && (
            <button
              type="button"
              onClick={toggleAll}
              style={{
                ...styles.toggleAll,
                color: todos.every(t => t.completed) ? '#737373' : '#d9d9d9',
              }}
              aria-label="Toggle all"
            >
              ❯
            </button>
          )}
          <input
            value={newText}
            onChange={e => setNewText(e.target.value)}
            placeholder="What needs to be done?"
            style={styles.newInput}
            autoFocus
          />
        </form>

        {filtered.length > 0 && (
          <ul style={styles.list}>
            {filtered.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <div style={styles.footer}>
            <span style={styles.count}>
              {activeCount} {activeCount === 1 ? 'item' : 'items'} left
            </span>
            <div style={styles.filters}>
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    ...styles.filterBtn,
                    ...(filter === f ? styles.filterActive : {}),
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            {completedCount > 0 && (
              <button onClick={clearCompleted} style={styles.clearBtn}>
                Clear completed
              </button>
            )}
          </div>
        )}
      </div>
      <p style={styles.hint}>Double-click to edit a todo</p>
    </div>
  )
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: '80px',
    paddingBottom: '40px',
    minHeight: '100vh',
  },
  card: {
    width: '100%',
    maxWidth: '550px',
    background: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,.2), 0 25px 50px rgba(0,0,0,.1)',
  },
  title: {
    textAlign: 'center',
    fontSize: '80px',
    fontWeight: 100,
    color: 'rgba(175,47,47,.15)',
    letterSpacing: '-1px',
    padding: '0 0 8px',
  },
  form: {
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid #ededed',
    position: 'relative',
  },
  toggleAll: {
    position: 'absolute',
    left: '12px',
    background: 'none',
    border: 'none',
    fontSize: '22px',
    cursor: 'pointer',
    transform: 'rotate(90deg)',
    padding: 0,
    lineHeight: 1,
  },
  newInput: {
    width: '100%',
    padding: '16px 16px 16px 60px',
    fontSize: '24px',
    border: 'none',
    outline: 'none',
    fontStyle: 'italic',
    color: '#4d4d4d',
    fontFamily: 'inherit',
  },
  list: {
    listStyle: 'none',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid #ededed',
    padding: '0 15px',
    minHeight: '60px',
    position: 'relative',
  },
  checkbox: {
    width: '40px',
    height: '40px',
    cursor: 'pointer',
    flexShrink: 0,
    accentColor: '#26a661',
  },
  label: {
    flex: 1,
    fontSize: '24px',
    color: '#4d4d4d',
    lineHeight: '1.2',
    cursor: 'default',
    wordBreak: 'break-word',
    padding: '8px 8px 8px 0',
    transition: 'color 0.2s',
  },
  completed: {
    color: '#d9d9d9',
    textDecoration: 'line-through',
  },
  deleteBtn: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#cc9a9a',
    fontSize: '30px',
    cursor: 'pointer',
    padding: '0 4px',
    lineHeight: 1,
    position: 'absolute',
    right: '10px',
  },
  editInput: {
    width: '100%',
    fontSize: '24px',
    border: '1px solid #999',
    padding: '6px 12px',
    outline: 'none',
    boxShadow: 'inset 0 -1px 5px 0 rgba(0,0,0,.2)',
    fontFamily: 'inherit',
    color: '#4d4d4d',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 15px',
    borderTop: '1px solid #e6e6e6',
    fontSize: '14px',
    color: '#777',
    flexWrap: 'wrap',
    gap: '8px',
  },
  count: {
    minWidth: '80px',
  },
  filters: {
    display: 'flex',
    gap: '4px',
  },
  filterBtn: {
    background: 'none',
    border: '1px solid transparent',
    borderRadius: '3px',
    padding: '3px 7px',
    cursor: 'pointer',
    color: 'inherit',
    fontSize: '14px',
    fontFamily: 'inherit',
  },
  filterActive: {
    borderColor: 'rgba(175,47,47,.2)',
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#777',
    fontSize: '14px',
    fontFamily: 'inherit',
    padding: 0,
  },
  hint: {
    marginTop: '24px',
    color: '#bbb',
    fontSize: '14px',
  },
}
