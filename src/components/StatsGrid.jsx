export default function StatsGrid({ items }) {
  const total = items.length;
  const lostCount = items.filter((i) => i.status === 'LOST').length;
  const foundCount = items.filter((i) => i.status === 'FOUND').length;
  const resolvedCount = items.filter((i) => i.status === 'RESOLVED').length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div>
          <div className="stat-label">Total MongoDB Docs</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-badge" style={{ background: '#eef2ff', color: '#4f46e5' }}>
          📦
        </div>
      </div>

      <div className="stat-card">
        <div>
          <div className="stat-label">Active Lost Reports</div>
          <div className="stat-value" style={{ color: '#dc2626' }}>
            {lostCount}
          </div>
        </div>
        <div className="stat-badge" style={{ background: '#fef2f2', color: '#dc2626' }}>
          🔎
        </div>
      </div>

      <div className="stat-card">
        <div>
          <div className="stat-label">Found &amp; Unclaimed</div>
          <div className="stat-value" style={{ color: '#059669' }}>
            {foundCount}
          </div>
        </div>
        <div className="stat-badge" style={{ background: '#ecfdf5', color: '#059669' }}>
          ✨
        </div>
      </div>

      <div className="stat-card">
        <div>
          <div className="stat-label">Items Reunited</div>
          <div className="stat-value" style={{ color: '#2563eb' }}>
            {resolvedCount}
          </div>
        </div>
        <div className="stat-badge" style={{ background: '#eff6ff', color: '#2563eb' }}>
          🤝
        </div>
      </div>
    </div>
  );
}
