# Todo

A focused React + Vite todo app with a clean workspace for capturing tasks, filtering them by status, and tracking progress over time.

## Features

- Add tasks from the composer and submit with Enter.
- Mark todos as active or completed.
- Filter the list by all, active, or completed items.
- Remove individual tasks or clear completed items in one action.
- Persist todos in `localStorage` so the list survives refreshes.

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint across the project.

## Project Structure

- `src/main.jsx` bootstraps the React app.
- `src/app/App.jsx` renders the todo page.
- `src/app/index.css` contains the global UI styling.
- `src/features/todos/` contains the feature components, hooks, and constants.

## Implementation Notes

- Todo state is managed in `src/features/todos/hooks/useTodos.js`.
- The current filter is handled in `src/features/todos/TodoPage.jsx`.
- Todos are stored with the `todo-app-v2` local storage key.

## Requirements

- Node.js 18 or newer is recommended.
- Install dependencies with `npm install` before running the app.
