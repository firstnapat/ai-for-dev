export const DeadlineStatus = Object.freeze({
  OVERDUE: 'overdue',
  SOON:    'soon',
  OK:      'ok',
  NONE:    'none',
});

const SORT_ORDER   = { overdue: 0, soon: 1, ok: 2, none: 3 };
const STATUS_ICON  = { overdue: '⚠', soon: '⏰', ok: '📅', none: '' };
const STATUS_LABEL = { overdue: 'Overdue · ', soon: 'Due ', ok: '', none: '' };

function isoToday() {
  return new Date().toISOString().slice(0, 10);
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export function getDeadlineStatus(deadline, done) {
  if (!deadline || done) return DeadlineStatus.NONE;
  const today = isoToday();
  if (deadline < today) return DeadlineStatus.OVERDUE;
  const daysUntil = (new Date(deadline) - new Date(today)) / 86_400_000;
  return daysUntil <= 2 ? DeadlineStatus.SOON : DeadlineStatus.OK;
}

export function deadlineLabel(iso, status) {
  return `${STATUS_ICON[status]} ${STATUS_LABEL[status]}${formatDate(iso)}`.trim();
}

export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    const diff =
      SORT_ORDER[getDeadlineStatus(a.deadline, a.done)] -
      SORT_ORDER[getDeadlineStatus(b.deadline, b.done)];
    if (diff !== 0) return diff;
    return (a.deadline || 'z').localeCompare(b.deadline || 'z');
  });
}
