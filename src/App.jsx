import { useState, useEffect } from 'react';
import * as TaskStore from './store/taskStore';
import Header from './components/Header';
import AddFormDesktop from './components/AddFormDesktop';
import TaskList from './components/TaskList';
import BottomNav from './components/BottomNav';
import Fab from './components/Fab';
import AddSheet from './components/AddSheet';

const THEME_COLORS = { work: '#4f6ef7', private: '#9b59b6' };

export default function App() {
  const [tasks,     setTasks]     = useState(TaskStore.load);
  const [activeTab, setActiveTab] = useState('work');
  const [sheetOpen, setSheetOpen] = useState(false);

  const tabTasks = tasks.filter(t => t.tab === activeTab);

  useEffect(() => {
    document.getElementById('theme-color').content = THEME_COLORS[activeTab];
  }, [activeTab]);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!sheetOpen) return;
    function onKeyDown(e) { if (e.key === 'Escape') setSheetOpen(false); }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [sheetOpen]);

  const addTask    = (text, deadline) => setTasks(TaskStore.add(tasks, text, activeTab, deadline));
  const toggleTask = id               => setTasks(TaskStore.toggle(tasks, id));
  const removeTask = id               => setTasks(TaskStore.remove(tasks, id));
  const clearDone  = ()               => setTasks(TaskStore.clearDone(tasks, activeTab));

  return (
    <>
      <Header
        activeTab={activeTab}
        tabTasks={tabTasks}
        allTasks={tasks}
        onTabSwitch={setActiveTab}
      />
      <AddFormDesktop activeTab={activeTab} onAdd={addTask} />
      <main className="app-main">
        <TaskList
          tabTasks={tabTasks}
          onToggle={toggleTask}
          onDelete={removeTask}
          onClearDone={clearDone}
        />
      </main>
      <BottomNav activeTab={activeTab} allTasks={tasks} onTabSwitch={setActiveTab} />
      <Fab
        activeTab={activeTab}
        sheetOpen={sheetOpen}
        onClick={() => setSheetOpen(s => !s)}
      />
      <AddSheet
        sheetOpen={sheetOpen}
        activeTab={activeTab}
        onAdd={addTask}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}
