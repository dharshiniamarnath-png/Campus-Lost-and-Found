import { hasCategoryMatch } from '../utils/itemHelpers';

export default function ItemCard({
  item,
  allItems,
  onZoom,
  onOpenClaim,
  onFilterByCategory,
  onDelete,
}) {
  const badgeLabel =
    item.status === 'LOST'
      ? 'LOST ITEM'
      : item.status === 'FOUND'
        ? 'FOUND ON CAMPUS'
        : 'RETURNED';

  const isMatch = hasCategoryMatch(item, allItems);

  return (
    <article className="item-card">
      <div className="item-image-wrap" onClick={() => onZoom(item)}>
        <img src={item.imageUrl} alt={item.title} />
        <span className={`status-badge badge-${item.status}`}>{badgeLabel}</span>
        {isMatch && (
          <span
            className="match-badge"
            title="Click to view matching category items"
            onClick={(e) => {
              e.stopPropagation();
              onFilterByCategory(item.category);
            }}
          >
            ⚡ Potential Match
          </span>
        )}
        <span className="zoom-hint">🔍 Click to Zoom</span>
      </div>

      <div className="item-body">
        <div className="item-meta-top">
          <span className="category-tag">{item.category}</span>
          <span>{item.date}</span>
        </div>

        <h3 className="item-title">{item.title}</h3>
        <p className="item-desc">{item.description}</p>

        <div className="item-details-list">
          <div>
            <strong>📍 Location:</strong> {item.location}
          </div>
          <div>
            <strong>👤 Posted by:</strong> {item.reporterName}
          </div>
          <div>
            <strong>🔐 Verification:</strong> {item.securityPrompt}
          </div>
        </div>

        <div className="item-footer">
          <span className="mongo-id">_id: ...{String(item._id).slice(-6)}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {item.status === 'RESOLVED' ? (
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#2563eb' }}>
                ✓ Claimed by {item.resolvedBy || 'Owner'}
              </span>
            ) : item.status === 'FOUND' ? (
              <button
                type="button"
                className="btn btn-found"
                style={{ padding: '0.42rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => onOpenClaim(item)}
              >
                That&apos;s Mine! Claim
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: '0.42rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => onOpenClaim(item)}
              >
                I Found This!
              </button>
            )}
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: '0.38rem 0.55rem', fontSize: '0.75rem' }}
              title="Remove listing from MongoDB"
              onClick={() => onDelete(item._id)}
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
