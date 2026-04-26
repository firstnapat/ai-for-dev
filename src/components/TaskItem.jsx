import { getDeadlineStatus, deadlineLabel, DeadlineStatus } from '../utils/deadlines';

export default function TaskItem({ task, onToggle, onDelete }) {
  const status = getDeadlineStatus(task.deadline, task.done);
  const statusClass = !task.done && status !== DeadlineStatus.NONE ? status : '';
  const classes = ['todo-item', task.done ? 'done' : '', statusClass]
    .filter(Boolean).join(' ');

  return (
    <li className={classes} data-tab={task.tab}>
      <button
        className="todo-check"
        onClick={() => onToggle(task.id)}
        aria-label="Toggle complete"
      />
      <div className="todo-body">
        <div className="todo-text">{task.text}</div>
        {task.deadline && (
          <div className="todo-deadline">{deadlineLabel(task.deadline, status)}</div>
        )}
      </div>
      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </li>
  );
}
