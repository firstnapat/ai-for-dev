import { sortTasks } from '../utils/deadlines';
import TaskItem from './TaskItem';

export default function TaskList({ tabTasks, onToggle, onDelete, onClearDone }) {
  const sorted = sortTasks(tabTasks);

  return (
    <>
      <div className="list-header">
        <span className="list-label">Tasks</span>
        <button className="btn-clear" onClick={onClearDone}>Clear done</button>
      </div>
      <ul className="todo-list">
        {sorted.length === 0 ? (
          <li className="empty">No tasks yet.<br />Tap + to add one.</li>
        ) : (
          sorted.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </ul>
    </>
  );
}
