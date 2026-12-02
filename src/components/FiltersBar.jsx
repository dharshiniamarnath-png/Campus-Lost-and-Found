import { CAMPUS_LOCATIONS, CATEGORIES } from '../utils/itemHelpers';

const STATUS_TABS = [
  { value: 'ALL', label: 'All Reports' },
  { value: 'LOST', label: 'Lost Items (Searching)' },
  { value: 'FOUND', label: 'Found Items (Ready to Claim)' },
  { value: 'RESOLVED', label: 'Resolved / Returned' },
];

export default function FiltersBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  locationFilter,
  onLocationChange,
  statusFilter,
  onStatusChange,
}) {
  return (
    <div className="controls-card">
      <div className="controls-top">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by item name, campus location (Library, Canteen, Hostel), or student..."
          />
        </div>

        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="ALL">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={locationFilter}
          onChange={(e) => onLocationChange(e.target.value)}
        >
          <option value="ALL">All Campus Locations</option>
          {CAMPUS_LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="tab-pills">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={`pill ${statusFilter === tab.value ? 'active' : ''}`}
            onClick={() => onStatusChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
