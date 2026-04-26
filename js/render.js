// ─── Deadline helpers ─────────────────────────────────────────────────────────

const DeadlineStatus = Object.freeze({ OVERDUE: 'overdue', SOON: 'soon', OK: 'ok', NONE: 'none' });

const SORT_ORDER   = { overdue: 0, soon: 1, ok: 2, none: 3 };
const STATUS_ICON  = { overdue: '⚠', soon: '⏰', ok: '📅', none: '' };
const STATUS_LABEL = { overdue: 'Overdue · ', soon: 'Due ', ok: '', none: '' };

function isoToday() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function getDeadlineStatus(deadline, done) {
  if (!deadline || done) return DeadlineStatus.NONE;
  const today = isoToday();
  if (deadline < today) return DeadlineStatus.OVERDUE;
  const daysUntil = (new Date(deadline) - new Date(today)) / 86_400_000;
  return daysUntil <= 2 ? DeadlineStatus.SOON : DeadlineStatus.OK;
}

function deadlineLabel(iso, status) {
  return `${STATUS_ICON[status]} ${STATUS_LABEL[status]}${formatDate(iso)}`.trim();
}

// ─── Sorting ──────────────────────────────────────────────────────────────────

function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    const diff = SORT_ORDER[getDeadlineStatus(a.deadline, a.done)]
               - SORT_ORDER[getDeadlineStatus(b.deadline, b.done)];
    if (diff !== 0) return diff;
    return (a.deadline || 'z').localeCompare(b.deadline || 'z');
  });
}

// ─── HTML builders ────────────────────────────────────────────────────────────

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildDeadlineHtml(task, status) {
  if (!task.deadline) return '';
  return `<div class="todo-deadline">${deadlineLabel(task.deadline, status)}</div>`;
}

function buildTaskHtml(task) {
  const status     = getDeadlineStatus(task.deadline, task.done);
  const statusClass = !task.done && status !== DeadlineStatus.NONE ? status : '';
  const classes    = ['todo-item', task.done ? 'done' : '', statusClass].filter(Boolean).join(' ');

  return `
    <li class="${classes}" data-tab="${task.tab}" data-id="${task.id}">
      <button class="todo-check" data-action="toggle" aria-label="Toggle complete"></button>
      <div class="todo-body">
        <div class="todo-text">${escapeHtml(task.text)}</div>
        ${buildDeadlineHtml(task, status)}
      </div>
      <button class="btn-delete" data-action="delete" aria-label="Delete">×</button>
    </li>`;
}

// ─── Renderer ────────────────────────────────────────────────────────────────

const Renderer = {
  list(el, tasks) {
    el.innerHTML = tasks.length
      ? sortTasks(tasks).map(buildTaskHtml).join('')
      : '<li class="empty">No tasks yet.<br>Tap + to add one.</li>';
  },

  // Updates all [data-badge] elements across both desktop and mobile nav
  badges(allTasks) {
    ['work', 'private'].forEach(tab => {
      const pending = allTasks.filter(t => t.tab === tab && !t.done).length;
      document.querySelectorAll(`[data-badge="${tab}"]`).forEach(el => {
        el.textContent = pending > 0 ? String(pending) : '';
      });
    });
  },

  stats(el, tasks) {
    const done    = tasks.filter(t => t.done).length;
    const overdue = tasks.filter(t => getDeadlineStatus(t.deadline, t.done) === DeadlineStatus.OVERDUE).length;
    const overdueHtml = overdue ? ` <span class="stat--overdue">· ${overdue} overdue</span>` : '';
    el.innerHTML = `<span>${done}/${tasks.length} done</span>${overdueHtml}`;
  },
};
