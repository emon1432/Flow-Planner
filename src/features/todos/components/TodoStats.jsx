export function TodoStats({ total, active, completed, onClearCompleted }) {
  return (
    <footer className="todo-stats">
      <p>
        <strong>{active}</strong> active / <strong>{completed}</strong> completed
      </p>
      <button className="clear-btn" type="button" onClick={onClearCompleted} disabled={!completed}>
        Clear Completed
      </button>
      <span className="todo-total">Total: {total}</span>
    </footer>
  )
}
