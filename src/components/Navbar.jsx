export default function Navbar({ activeView, onSwitchView, onOpenReport, dbMode }) {
  const dbLabel =
    dbMode === 'in-memory-mongodb'
      ? 'MongoDB (In-Memory Dev) • Express • React • Node.js'
      : dbMode === 'mongodb'
        ? 'MongoDB • Express • React • Node.js'
        : 'Connecting to Node/MongoDB API...';

  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="brand">
          <div className="brand-icon">CF</div>
          <div>
            <div className="brand-title">CampusFind</div>
            <div className="brand-subtitle">
              <span
                className="status-dot"
                style={{ background: dbMode ? '#10b981' : '#f59e0b' }}
              />
              {dbLabel}
            </div>
          </div>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className={`btn btn-outline ${activeView === 'feed' ? 'active' : ''}`}
            onClick={() => onSwitchView('feed')}
          >
            Campus Feed
          </button>
          <button
            type="button"
            className={`btn btn-outline ${activeView === 'mern' ? 'active' : ''}`}
            onClick={() => onSwitchView('mern')}
          >
            MongoDB &amp; MERN Code
          </button>
          <button
            type="button"
            className="btn btn-lost"
            onClick={() => onOpenReport('LOST')}
          >
            + Lost an Item
          </button>
          <button
            type="button"
            className="btn btn-found"
            onClick={() => onOpenReport('FOUND')}
          >
            + Found an Item
          </button>
        </div>
      </div>
    </header>
  );
}
