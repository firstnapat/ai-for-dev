import { getDeadlineStatus, DeadlineStatus } from '../utils/deadlines';

const TAB_LABELS = { work: 'Work', private: 'Personal' };

function Stats({ tabTasks }) {
  const done    = tabTasks.filter(t => t.done).length;
  const overdue = tabTasks.filter(t => getDeadlineStatus(t.deadline, t.done) === DeadlineStatus.OVERDUE).length;

  return (
    <div className="header-stats">
      <span>{done}/{tabTasks.length} done</span>
      {overdue > 0 && <span className="stat--overdue"> · {overdue} overdue</span>}
    </div>
  );
}

export default function Header({ activeTab, tabTasks, allTasks, onTabSwitch }) {
  const pendingCount = tab => allTasks.filter(t => t.tab === tab && !t.done).length;

  return (
    <header className="app-header">
      <div className="header-top">
        <h1 className="header-title">{TAB_LABELS[activeTab]}</h1>
        <Stats tabTasks={tabTasks} />
      </div>
      <div className="header-tabs">
        {['work', 'private'].map(tab => (
          <button
            key={tab}
            className={`tab${activeTab === tab ? ' active' : ''}`}
            data-tab={tab}
            onClick={() => onTabSwitch(tab)}
          >
            <span className="dot" />
            {TAB_LABELS[tab]}
            <span className="badge">{pendingCount(tab) || ''}</span>
          </button>
        ))}
      </div>
    </header>
  );
}
