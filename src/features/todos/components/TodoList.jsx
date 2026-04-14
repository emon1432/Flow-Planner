import { TodoItem } from "./TodoItem";

export function TodoList({ todos, onToggle, onDelete }) {
  if (!todos.length) {
    return (
      <div className="todo-empty" role="status" aria-live="polite">
        No tasks here yet. Add one to get started.
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
