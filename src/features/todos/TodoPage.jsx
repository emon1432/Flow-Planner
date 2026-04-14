import { useMemo, useState } from 'react'
import { TodoComposer } from './components/TodoComposer'
import { TodoFilters } from './components/TodoFilters'
import { TodoList } from './components/TodoList'
import { TodoStats } from './components/TodoStats'
import { useTodos } from './hooks/useTodos'

function filterTodos(todos, filter) {
  if (filter === 'active') {
    return todos.filter((todo) => !todo.completed)
  }

  if (filter === 'completed') {
    return todos.filter((todo) => todo.completed)
  }

  return todos
}

export function TodoPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted, summary } = useTodos()

  const visibleTodos = useMemo(() => filterTodos(todos, activeFilter), [todos, activeFilter])

  return (
    <main className="page-shell">
      <section className="todo-panel" aria-label="Todo application">
        <p className="kicker">Flow planner</p>
        <h1 className="title">Shape your day with clarity</h1>
        <p className="subtitle">
          Organize tasks, focus on what matters, and keep momentum with a clean and expressive workspace.
        </p>

        <TodoComposer onAdd={addTodo} />
        <TodoFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
        <TodoStats
          total={summary.total}
          active={summary.active}
          completed={summary.completed}
          onClearCompleted={clearCompleted}
        />
      </section>
    </main>
  )
}
