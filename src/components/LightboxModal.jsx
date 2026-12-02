export default function LightboxModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: '680px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{item.title}</h2>
          <button type="button" className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body" style={{ textAlign: 'center' }}>
          <img
            src={item.imageUrl}
            alt={item.title}
            style={{
              width: '100%',
              maxHeight: '420px',
              objectFit: 'contain',
              borderRadius: '10px',
              background: '#f8fafc',
            }}
          />
          <p style={{ marginTop: '0.85rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {item.description} — Location: {item.location} ({item.date})
          </p>
        </div>
      </div>
    </div>
  );
}
