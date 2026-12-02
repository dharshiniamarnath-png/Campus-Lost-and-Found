import { useEffect, useState } from 'react';

export default function ClaimModal({ item, onClose, onConfirmClaim }) {
  const [claimantName, setClaimantName] = useState('');
  const [claimantAnswer, setClaimantAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setClaimantName('');
      setClaimantAnswer('');
      setError('');
    }
  }, [item]);

  if (!item) return null;

  const isFound = item.status === 'FOUND';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await onConfirmClaim(item._id, {
        resolvedBy: claimantName.trim(),
        claimantAnswer: claimantAnswer.trim(),
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update claim in MongoDB');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            {isFound ? 'Verify Ownership & Claim Item' : 'Notify Owner You Found This Item'}
          </h2>
          <button type="button" className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <div
            style={{
              display: 'flex',
              gap: '0.85rem',
              alignItems: 'center',
              marginBottom: '1rem',
              background: '#f8fafc',
              padding: '0.75rem',
              borderRadius: '10px',
              border: '1px solid #e2e8f0',
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              style={{ width: '72px', height: '54px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.title}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                📍 {item.location} • {item.date}
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#fffbeb',
              border: '1px solid #fde68a',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.84rem',
              marginBottom: '1rem',
            }}
          >
            <strong>🔐 Security Verification Prompt:</strong>
            <br />
            {item.securityPrompt}
          </div>

          {error && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                padding: '0.6rem 0.8rem',
                borderRadius: '8px',
                fontSize: '0.84rem',
                marginBottom: '1rem',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Full Name &amp; Roll Number *</label>
              <input
                type="text"
                className="form-control"
                required
                value={claimantName}
                onChange={(e) => setClaimantName(e.target.value)}
                placeholder="e.g. Priya Nair (23CS104)"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {isFound
                  ? 'Your Answer to Security Prompt *'
                  : 'Where can the owner collect it? *'}
              </label>
              <input
                type="text"
                className="form-control"
                required
                value={claimantAnswer}
                onChange={(e) => setClaimantAnswer(e.target.value)}
                placeholder="Enter verification details..."
              />
            </div>

            <div
              style={{
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                padding: '0.7rem',
                borderRadius: '8px',
                fontSize: '0.82rem',
                color: '#065f46',
                marginBottom: '1rem',
              }}
            >
              <strong>Handover Contact:</strong> {item.reporterName} ({item.reporterContact})
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="btn btn-primary">
                {submitting ? 'Updating...' : 'Confirm & Mark Resolved'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
