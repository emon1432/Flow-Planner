import { TODO_FILTERS } from '../constants'

export function TodoFilters({ activeFilter, onFilterChange }) {
  return (
    <div className="todo-filters" role="tablist" aria-label="Task filters">
      {Object.entries(TODO_FILTERS).map(([value, label]) => (
        <button
          key={value}
          className={activeFilter === value ? 'filter-btn is-active' : 'filter-btn'}
          type="button"
          role="tab"
          aria-selected={activeFilter === value}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
