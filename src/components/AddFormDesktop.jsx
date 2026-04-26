import { useState } from 'react';

function defaultTomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function AddFormDesktop({ activeTab, onAdd }) {
  const [text, setText] = useState('');
  const [date, setDate] = useState(defaultTomorrow);

  function handleAdd() {
    if (!text.trim()) return;
    onAdd(text.trim(), date);
    setText('');
  }

  return (
    <div className="add-form-desktop">
      <div className="add-form-row">
        <input
          className="input-text"
          type="text"
          placeholder="New task…"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }}
        />
        <input
          className="input-date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
        <button
          className={`btn-add${activeTab === 'private' ? ' private' : ''}`}
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
    </div>
  );
}
