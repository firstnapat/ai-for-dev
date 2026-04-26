import { useState, useEffect, useRef } from 'react';

function defaultTomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function AddSheet({ sheetOpen, activeTab, onAdd, onClose }) {
  const [text, setText] = useState('');
  const [date, setDate] = useState(defaultTomorrow);
  const inputRef = useRef(null);

  useEffect(() => {
    if (sheetOpen) inputRef.current?.focus();
    else setText('');
  }, [sheetOpen]);

  function handleAdd() {
    if (!text.trim()) { inputRef.current?.focus(); return; }
    onAdd(text.trim(), date);
    onClose();
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter')  handleAdd();
    if (e.key === 'Escape') onClose();
  }

  return (
    <>
      <div
        className={`sheet-backdrop${sheetOpen ? ' open' : ''}`}
        onClick={onClose}
      />
      <div
        className={`add-sheet${sheetOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Add task"
      >
        <div className="sheet-handle" aria-hidden="true" />
        <h2 className="sheet-title">New Task</h2>
        <input
          ref={inputRef}
          className="sheet-input"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
        />
        <label className="sheet-label" htmlFor="sheet-date">
          Deadline <span>(optional)</span>
        </label>
        <input
          id="sheet-date"
          className="sheet-date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
        <button
          className={`btn-submit${activeTab === 'private' ? ' private' : ''}`}
          onClick={handleAdd}
        >
          Add Task
        </button>
      </div>
    </>
  );
}
