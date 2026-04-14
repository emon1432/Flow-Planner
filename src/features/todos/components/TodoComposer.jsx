import { useState } from 'react'

export function TodoComposer({ onAdd }) {
  const [value, setValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const text = value.trim()

    if (!text) return

    onAdd(text)
    setValue('')
  }

  return (
    <form className="todo-composer" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="todo-input">
        Add a task
      </label>
      <input
        id="todo-input"
        className="todo-input"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Capture a task, then hit Enter"
        autoComplete="off"
      />
      <button className="todo-add-btn" type="submit">
        Add
      </button>
    </form>
  )
}
