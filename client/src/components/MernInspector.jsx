export default function MernInspector({ items, dbMode, onReset }) {
  const sanitized = items.map((doc) => ({
    ...doc,
    imageUrl:
      doc.imageUrl && doc.imageUrl.startsWith('data:image')
        ? `${doc.imageUrl.slice(0, 48)}...[base64/svg]`
        : doc.imageUrl,
  }));

  return (
    <section className="inspector-section active">
      <div className="controls-card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              Live MongoDB Collection (<code>campus_lost_found.items</code>)
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Connected to Node.js + Express + Mongoose (
              <strong>{dbMode || 'connecting'}</strong>). Every report, claim, or deletion updates
              this real MongoDB collection.
            </p>
          </div>
          <button type="button" className="btn btn-outline" onClick={onReset}>
            Reset Sample MongoDB Data
          </button>
        </div>
        <pre className="code-block">{JSON.stringify(sanitized, null, 2)}</pre>
      </div>

      <div className="controls-card">
        <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
          MERN Architecture (React + Express + Mongoose + Node.js)
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          React frontend (<code>client/src/</code>) communicates with Express API endpoints in{' '}
          <code>server/routes/itemRoutes.js</code> backed by Mongoose model{' '}
          <code>server/models/Item.js</code>.
        </p>
        <pre className="code-block">
{`GET    /api/health          -> Database & API health status
GET    /api/items           -> Fetch items from MongoDB (supports status, category, location, search)
POST   /api/items           -> Insert a new LOST or FOUND item document into MongoDB
PATCH  /api/items/:id/claim -> Mark item RESOLVED with claimant verification details
DELETE /api/items/:id       -> Remove an item document from MongoDB
POST   /api/items/reset     -> Re-seed the sample campus items collection`}
        </pre>
      </div>
    </section>
  );
}
