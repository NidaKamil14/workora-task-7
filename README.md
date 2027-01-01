# Day Board in React

**Live app** · [Day Board on GitHub Pages](https://nidakamil14.github.io/workora-task-7/)

Day Board is a React and Vite rebuild of the Task 3 to-do board, made for Workora Web Development Task 7.

![Day Board showing four tasks, two completed](screenshot.png)

## What it does

- Add tasks through a controlled form that trims whitespace and explains invalid input.
- Mark tasks complete or active, delete individual tasks, and clear all completed tasks.
- Switch between All, Active, and Done and see how many tasks are left.
- Save tasks to browser local storage so they survive a reload.

## Component structure

```text
App             Owns tasks and the selected filter, and saves tasks to local storage
├── Header      Displays the board title
├── TaskForm    Owns the input text and validation message, and calls onAdd
├── FilterBar   Receives the current filter and calls onChange
├── TaskList    Receives tasks, the filter, and the toggle and delete callbacks
│   └── TaskItem Receives one task and forwards its ID to onToggle or onDelete
└── Summary     Receives all tasks and calls onClearDone
```

`App` uses `useState` for the shared tasks and filter, while `TaskForm` uses its own state for the draft and validation message. When someone checks a task, `TaskItem` calls the callback that `App` passed through `TaskList`, and `App` updates the task array. A lazy initializer loads saved tasks at startup, and a `useEffect` writes changes to local storage.

## Run locally

Use Node.js 22.12 or newer in a supported LTS release.

```sh
npm ci
npm run dev
```

## Verification

`npm run check` passed all 27 kit checks. `npm run build` generated the production site, and the production bundle passed interaction checks for validation, filtering, completion, deletion, clearing completed tasks, and restoring saved tasks.

![Output from the kit checker showing 27 of 27 checks passed](screenshot-checks.png)

## Deploy

The GitHub Pages workflow runs the checks, builds the app, and publishes `dist` on pushes to `main`.

Import the repository into Netlify or Vercel as a Vite project. Use `npm run build` as the build command and `dist` as the output directory. Use Node.js 22 or 24.

## What this project demonstrates

Keeping shared state in `App` lets the task list, filter controls, and summary update from the same data. Passing a function to the task setter ensures each change starts with the latest task array. Deriving the visible list on render keeps the selected filter out of saved task data.
