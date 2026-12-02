import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  claimItem,
  createItem,
  deleteItem,
  fetchHealth,
  fetchItems,
  resetItems,
} from './api/itemsApi';
import ClaimModal from './components/ClaimModal';
import FiltersBar from './components/FiltersBar';
import ItemCard from './components/ItemCard';
import LightboxModal from './components/LightboxModal';
import MernInspector from './components/MernInspector';
import Navbar from './components/Navbar';
import ReportModal from './components/ReportModal';
import StatsGrid from './components/StatsGrid';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dbMode, setDbMode] = useState('');

  const [activeView, setActiveView] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [locationFilter, setLocationFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [reportModalType, setReportModalType] = useState(null);
  const [claimTarget, setClaimTarget] = useState(null);
  const [lightboxTarget, setLightboxTarget] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [health, docs] = await Promise.all([fetchHealth(), fetchItems()]);
      setDbMode(health.databaseMode || 'mongodb');
      setItems(docs);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to reach the Node.js + MongoDB backend on http://localhost:5000.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
      const matchesCategory = categoryFilter === 'ALL' || item.category === categoryFilter;
      const matchesLocation = locationFilter === 'ALL' || item.location === locationFilter;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.reporterName.toLowerCase().includes(query);
      return matchesStatus && matchesCategory && matchesLocation && matchesQuery;
    });
  }, [items, searchQuery, categoryFilter, locationFilter, statusFilter]);

  const handleCreateItem = async (payload) => {
    const created = await createItem(payload);
    setItems((prev) => [created, ...prev]);
  };

  const handleConfirmClaim = async (id, payload) => {
    const updated = await claimItem(id, payload);
    setItems((prev) => prev.map((item) => (item._id === id ? updated : item)));
  };

  const handleDeleteItem = async (id) => {
    await deleteItem(id);
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  const handleResetDatabase = async () => {
    const docs = await resetItems();
    setItems(docs);
  };

  const handleFilterByCategory = (category) => {
    setCategoryFilter(category);
    setStatusFilter('ALL');
  };

  return (
    <>
      <Navbar
        activeView={activeView}
        onSwitchView={setActiveView}
        onOpenReport={(type) => setReportModalType(type)}
        dbMode={dbMode}
      />

      <main className="container">
        {activeView === 'feed' ? (
          <section>
            <div className="hero-banner">
              <div className="hero-text">
                <h1>Campus Lost &amp; Found Portal</h1>
                <p>
                  Lost something on campus? Search verified photos posted by students and staff.
                  Found a misplaced item? Upload a photo and set a security check so the rightful
                  owner can reclaim it.
                </p>
              </div>
              <div className="hero-cta-group">
                <button
                  type="button"
                  className="btn btn-lost"
                  onClick={() => setReportModalType('LOST')}
                >
                  Report Lost Item
                </button>
                <button
                  type="button"
                  className="btn btn-found"
                  onClick={() => setReportModalType('FOUND')}
                >
                  Post Found Item
                </button>
              </div>
            </div>

            <StatsGrid items={items} />

            <FiltersBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              locationFilter={locationFilter}
              onLocationChange={setLocationFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
            />

            {error && (
              <div
                className="controls-card"
                style={{ borderColor: '#fecaca', background: '#fef2f2', color: '#dc2626' }}
              >
                <strong>Backend Connection Error:</strong> {error}
              </div>
            )}

            <div className="items-grid">
              {loading ? (
                <div className="empty-state">
                  <h3>Loading items from MongoDB...</h3>
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="empty-state">
                  <h3>No matching campus items found</h3>
                  <p>Try clearing your search filters or report a new lost/found item.</p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <ItemCard
                    key={item._id}
                    item={item}
                    allItems={items}
                    onZoom={(target) => setLightboxTarget(target)}
                    onOpenClaim={(target) => setClaimTarget(target)}
                    onFilterByCategory={handleFilterByCategory}
                    onDelete={handleDeleteItem}
                  />
                ))
              )}
            </div>
          </section>
        ) : (
          <MernInspector items={items} dbMode={dbMode} onReset={handleResetDatabase} />
        )}
      </main>

      <ReportModal
        isOpen={Boolean(reportModalType)}
        itemType={reportModalType || 'LOST'}
        onClose={() => setReportModalType(null)}
        onSubmit={handleCreateItem}
      />

      <ClaimModal
        item={claimTarget}
        onClose={() => setClaimTarget(null)}
        onConfirmClaim={handleConfirmClaim}
      />

      <LightboxModal
        item={lightboxTarget}
        onClose={() => setLightboxTarget(null)}
      />
    </>
  );
}
