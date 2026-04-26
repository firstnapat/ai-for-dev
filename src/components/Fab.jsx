export default function Fab({ activeTab, sheetOpen, onClick }) {
  const classes = ['fab', activeTab === 'private' ? 'private' : '', sheetOpen ? 'open' : '']
    .filter(Boolean).join(' ');

  return (
    <button className={classes} onClick={onClick} aria-label="Add task">
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path strokeLinecap="round" d="M12 4v16m8-8H4" />
      </svg>
    </button>
  );
}
