const STORAGE_KEY = 'todo_tasks';

const TaskStore = (() => {
  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  return {
    getAll:    ()    => [...tasks],
    getByTab:  (tab) => tasks.filter(t => t.tab === tab),

    add(text, tab, deadline) {
      tasks.push({ id: Date.now(), text, tab, deadline, done: false });
      persist();
    },

    toggle(id) {
      const task = tasks.find(t => t.id === id);
      if (task) { task.done = !task.done; persist(); }
    },

    remove(id) {
      tasks = tasks.filter(t => t.id !== id);
      persist();
    },

    clearDone(tab) {
      tasks = tasks.filter(t => !(t.done && t.tab === tab));
      persist();
    },
  };
})();
