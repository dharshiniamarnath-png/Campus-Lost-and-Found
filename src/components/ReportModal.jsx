import { useEffect, useState } from 'react';
import { CAMPUS_LOCATIONS, CATEGORIES, makeSvgPhoto } from '../utils/itemHelpers';

export default function ReportModal({ isOpen, itemType, onClose, onSubmit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState(CAMPUS_LOCATIONS[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [securityPrompt, setSecurityPrompt] = useState('');
  const [uploadedBase64, setUploadedBase64] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setCategory(CATEGORIES[0]);
      setLocation(CAMPUS_LOCATIONS[0]);
      setDate(new Date().toISOString().split('T')[0]);
      setDescription('');
      setReporterName('');
      setReporterContact('');
      setSecurityPrompt('');
      setUploadedBase64('');
      setError('');
    }
  }, [isOpen, itemType]);

  if (!isOpen) return null;

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedBase64(e.target?.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const imageUrl =
      uploadedBase64 ||
      makeSvgPhoto(
        itemType === 'LOST' ? '#991b1b' : '#065f46',
        itemType === 'LOST' ? '#ef4444' : '#10b981',
        itemType === 'LOST' ? '🔎' : '📦',
        title.trim().slice(0, 26),
        `${location} • ${category}`
      );

    try {
      await onSubmit({
        type: itemType,
        title: title.trim(),
        category,
        location,
        date,
        description: description.trim(),
        imageUrl,
        reporterName: reporterName.trim(),
        reporterContact: reporterContact.trim(),
        securityPrompt: securityPrompt.trim() || 'Verify unique marks with reporter',
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save item to MongoDB');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            {itemType === 'LOST'
              ? 'Report a Lost Item on Campus'
              : 'Post a Found Item for Owner to Claim'}
          </h2>
          <button type="button" className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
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

          <form onSubmit={handleFormSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Item Title *</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Casio fx-991EX Calculator"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Campus Location *</label>
                <select
                  className="form-control"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  {CAMPUS_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input
                  type="date"
                  className="form-control"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description &amp; Identifying Marks *</label>
              <textarea
                className="form-control"
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Color, brand, stickers, or where exactly it was seen..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Item Photo (Helps Owners Identify Immediately)
              </label>
              <label className="upload-box" style={{ display: 'block' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--primary)' }}>
                  Click to upload item image (JPG/PNG)
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Or leave blank to auto-generate a category visual
                </div>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleImageUpload}
                />
              </label>
              {uploadedBase64 && (
                <img src={uploadedBase64} className="preview-thumb" alt="Preview" />
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name &amp; Dept *</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="e.g. Karthik R (CSE 3rd Yr)"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Contact (Phone / Email) *</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={reporterContact}
                  onChange={(e) => setReporterContact(e.target.value)}
                  placeholder="e.g. +91 98401 XXXXX"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Verification Question / Drop-off Desk *</label>
              <input
                type="text"
                className="form-control"
                value={securityPrompt}
                onChange={(e) => setSecurityPrompt(e.target.value)}
                placeholder="e.g. What wallpaper is on the lockscreen? / Deposited at Library Desk"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '1rem' }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className={`btn ${itemType === 'LOST' ? 'btn-lost' : 'btn-found'}`}
              >
                {submitting
                  ? 'Saving to MongoDB...'
                  : itemType === 'LOST'
                    ? 'Publish Lost Alert'
                    : 'Publish Found Item'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
