const TABS = [
  {
    id: 'work',
    label: 'Work',
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path strokeLinecap="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>
    ),
  },
  {
    id: 'private',
    label: 'Personal',
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
];

export default function BottomNav({ activeTab, allTasks, onTabSwitch }) {
  const pendingCount = tab => allTasks.filter(t => t.tab === tab && !t.done).length;

  return (
    <nav className="bottom-nav" role="tablist">
      {TABS.map(({ id, label, icon }) => {
        const count = pendingCount(id);
        return (
          <button
            key={id}
            className={`nav-tab${activeTab === id ? ' active' : ''}`}
            data-tab={id}
            role="tab"
            onClick={() => onTabSwitch(id)}
          >
            {icon}
            <span>{label}</span>
            <span className="nav-badge">{count > 0 ? count : ''}</span>
          </button>
        );
      })}
    </nav>
  );
}
