const STORAGE_KEY = 'todo_tasks';

function persist(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  return tasks;
}

export const load = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

export const add = (tasks, text, tab, deadline) =>
  persist([...tasks, { id: Date.now(), text, tab, deadline, done: false }]);

export const toggle = (tasks, id) =>
  persist(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));

export const remove = (tasks, id) =>
  persist(tasks.filter(t => t.id !== id));

export const clearDone = (tasks, tab) =>
  persist(tasks.filter(t => !(t.done && t.tab === tab)));
