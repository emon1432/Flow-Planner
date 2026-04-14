export function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? "todo-item is-done" : "todo-item"}>
      <label className="todo-label">
        <input
          className="todo-checkbox"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-text">{todo.text}</span>
      </label>

      <button
        className="delete-btn"
        type="button"
        onClick={() => onDelete(todo.id)}
      >
        Remove
      </button>
    </li>
  );
}
