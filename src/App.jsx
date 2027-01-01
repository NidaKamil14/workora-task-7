import { useEffect, useState } from 'react';
import { addTask, clearDone, removeTask, toggleTask } from './tasks.js';
import { loadTasks, saveTasks } from './storage.js';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TaskList from './components/TaskList.jsx';
import Summary from './components/Summary.jsx';

// The browser's localStorage, or null when the browser has it turned off (then even reading it throws).
function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

// storage is a prop so that check.mjs can pass a stand-in; in the page it is localStorage.
export default function App({ storage = browserStorage() }) {
  const [tasks, setTasks] = useState(() => loadTasks(storage));
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    saveTasks(storage, tasks);
  }, [storage, tasks]);

  function handleAdd(text) {
    setTasks((current) => addTask(current, text));
  }

  function handleToggle(id) {
    setTasks((current) => toggleTask(current, id));
  }

  function handleDelete(id) {
    setTasks((current) => removeTask(current, id));
  }

  function handleClearDone() {
    setTasks((current) => clearDone(current));
  }

  // The board: data goes down as props, changes come back up through the on... functions.
  return (
    <main className="board">
      <Header />
      <TaskForm onAdd={handleAdd} />
      <FilterBar filter={filter} onChange={setFilter} />
      <TaskList tasks={tasks} filter={filter} onToggle={handleToggle} onDelete={handleDelete} />
      <Summary tasks={tasks} onClearDone={handleClearDone} />
    </main>
  );
}
