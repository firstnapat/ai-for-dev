const DESKTOP_BP = window.matchMedia('(min-width: 640px)');

const App = (() => {
  const DEFAULT_TAB = 'work';
  const THEME_COLORS = { work: '#4f6ef7', private: '#9b59b6' };
  const TAB_LABELS   = { work: 'Work', private: 'Personal' };

  let activeTab  = DEFAULT_TAB;
  let sheetOpen  = false;

  // ─── Element refs ──────────────────────────────────────────────────────────
  const el = {
    todoList:      document.getElementById('todo-list'),
    statsBar:      document.getElementById('stats-bar'),
    headerTitle:   document.getElementById('header-title'),
    clearBtn:      document.getElementById('clear-btn'),
    // Desktop
    taskInputDesk: document.getElementById('task-input-desktop'),
    dateInputDesk: document.getElementById('date-input-desktop'),
    addBtnDesk:    document.getElementById('add-btn-desktop'),
    // Mobile sheet
    fab:           document.getElementById('fab-btn'),
    backdrop:      document.getElementById('sheet-backdrop'),
    sheet:         document.getElementById('add-sheet'),
    taskInputMob:  document.getElementById('task-input'),
    dateInputMob:  document.getElementById('date-input'),
    submitBtn:     document.getElementById('submit-btn'),
    themeColor:    document.getElementById('theme-color'),
  };

  // ─── Sheet ────────────────────────────────────────────────────────────────
  function openSheet() {
    sheetOpen = true;
    el.sheet.classList.add('open');
    el.backdrop.classList.add('open');
    el.fab.classList.add('open');
    el.taskInputMob.focus();
  }

  function closeSheet() {
    sheetOpen = false;
    el.sheet.classList.remove('open');
    el.backdrop.classList.remove('open');
    el.fab.classList.remove('open');
    el.taskInputMob.value = '';
  }

  // ─── Add task ─────────────────────────────────────────────────────────────
  function addTask(textEl, dateEl, onSuccess) {
    const text = textEl.value.trim();
    if (!text) { textEl.focus(); return; }
    TaskStore.add(text, activeTab, dateEl.value);
    textEl.value = '';
    textEl.focus();
    onSuccess?.();
    refresh();
  }

  // ─── Tab switch ───────────────────────────────────────────────────────────
  function switchTab(tab) {
    activeTab = tab;
    const isPrivate = tab === 'private';

    document.querySelectorAll('.tab, .nav-tab').forEach(t =>
      t.classList.toggle('active', t.dataset.tab === tab)
    );

    el.fab.classList.toggle('private', isPrivate);
    el.submitBtn.classList.toggle('private', isPrivate);
    if (el.addBtnDesk) el.addBtnDesk.classList.toggle('private', isPrivate);

    el.headerTitle.textContent = TAB_LABELS[tab];
    el.themeColor.content = THEME_COLORS[tab];

    refresh();
  }

  // ─── State → view ─────────────────────────────────────────────────────────
  function refresh() {
    const tabTasks = TaskStore.getByTab(activeTab);
    Renderer.list(el.todoList, tabTasks);
    Renderer.badges(TaskStore.getAll());
    Renderer.stats(el.statsBar, tabTasks);
  }

  // ─── Event handlers ───────────────────────────────────────────────────────
  function handleTabClick(e) {
    const tabEl = e.target.closest('[data-tab]');
    if (tabEl && (tabEl.classList.contains('tab') || tabEl.classList.contains('nav-tab'))) {
      switchTab(tabEl.dataset.tab);
    }
  }

  function handleListClick(e) {
    const item   = e.target.closest('[data-id]');
    const action = e.target.dataset.action;
    if (!item || !action) return;
    const id = Number(item.dataset.id);
    if (action === 'toggle') TaskStore.toggle(id);
    if (action === 'delete') TaskStore.remove(id);
    refresh();
  }

  // ─── Init ─────────────────────────────────────────────────────────────────
  function setDefaultDates() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().slice(0, 10);
    [el.dateInputMob, el.dateInputDesk].forEach(input => { if (input) input.value = iso; });
  }

  function bindEvents() {
    // Tab switching (delegation — works for both header tabs + bottom nav)
    document.addEventListener('click', handleTabClick);

    // List actions (toggle / delete)
    el.todoList.addEventListener('click', handleListClick);

    // Clear done
    el.clearBtn.addEventListener('click', () => { TaskStore.clearDone(activeTab); refresh(); });

    // FAB
    el.fab.addEventListener('click', () => { sheetOpen ? closeSheet() : openSheet(); });

    // Backdrop
    el.backdrop.addEventListener('click', closeSheet);

    // Mobile sheet
    el.submitBtn.addEventListener('click', () => addTask(el.taskInputMob, el.dateInputMob, closeSheet));
    el.taskInputMob.addEventListener('keydown', e => {
      if (e.key === 'Enter')  addTask(el.taskInputMob, el.dateInputMob, closeSheet);
      if (e.key === 'Escape') closeSheet();
    });

    // Desktop form
    el.addBtnDesk.addEventListener('click', () => addTask(el.taskInputDesk, el.dateInputDesk));
    el.taskInputDesk.addEventListener('keydown', e => {
      if (e.key === 'Enter') addTask(el.taskInputDesk, el.dateInputDesk);
    });

    // Global escape
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheetOpen) closeSheet(); });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }

  function init() {
    setDefaultDates();
    bindEvents();
    registerServiceWorker();
    refresh();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => App.init());
