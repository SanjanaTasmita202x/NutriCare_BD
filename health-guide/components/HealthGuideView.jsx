import { useMemo, useState } from 'react';
import {
  HEALTH_GUIDE_CONDITIONS,
  HEALTH_GUIDE_CONDITION_TITLES,
  filterHealthGuideItems,
  getHealthGuideItems,
} from '../data/healthGuideData.js';

export default function HealthGuideView({ onNavigate }) {
  const [selectedCondition, setSelectedCondition] = useState(null);
  const [selectedTab, setSelectedTab] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (!selectedCondition || !selectedTab) return [];
    const baseItems = getHealthGuideItems(selectedCondition, selectedTab);
    return filterHealthGuideItems(baseItems, searchQuery);
  }, [selectedCondition, selectedTab, searchQuery]);

  function openCondition(conditionId) {
    setSelectedCondition(conditionId);
    setSelectedTab(null);
    setSearchQuery('');
  }

  function closeToCondition() {
    setSelectedCondition(null);
    setSelectedTab(null);
    setSearchQuery('');
  }

  function openList(categoryType) {
    setSelectedTab(categoryType);
    setSearchQuery('');
  }

  function closeToCategory() {
    setSelectedTab(null);
    setSearchQuery('');
  }

  function handleBackToDashboard() {
    closeToCondition();
    onNavigate('home-screen');
  }

  const isMainVisible = !selectedCondition;
  const isCategoryVisible = Boolean(selectedCondition) && !selectedTab;
  const isListVisible = Boolean(selectedCondition) && Boolean(selectedTab);

  const conditionTitle = selectedCondition
    ? HEALTH_GUIDE_CONDITION_TITLES[selectedCondition]
    : 'Condition';

  const listTitle =
    selectedCondition && selectedTab
      ? `${HEALTH_GUIDE_CONDITION_TITLES[selectedCondition]} \u2014 ${
          selectedTab === 'recommended' ? 'Food Suitable for Your Health' : 'Watch Your Intake'
        }`
      : 'Category';

  return (
    <div id="health-guide" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={handleBackToDashboard}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">Health Food Guide</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div id="hg-main-view" style={{ display: isMainVisible ? 'block' : 'none' }}>
          <div className="category-grid">
            {HEALTH_GUIDE_CONDITIONS.map((condition) => (
              <div key={condition.id} className="category-card">
                <div className="category-emoji">{condition.icon}</div>
                <div className="category-name">{condition.title}</div>
                <button
                  type="button"
                  className="primary-btn explore-btn"
                  onClick={() => openCondition(condition.id)}
                >
                  Explore
                </button>
              </div>
            ))}
          </div>
        </div>

        <div id="hg-category-view" style={{ display: isCategoryVisible ? 'block' : 'none' }}>
          <button
            type="button"
            className="pill-btn active"
            style={{ marginBottom: '16px' }}
            onClick={closeToCondition}
          >
            ← Back to Conditions
          </button>

          <h2 id="hg-condition-title" style={{ marginBottom: '16px', textAlign: 'center' }}>
            {conditionTitle}
          </h2>

          <div className="hg-category-cards-container">
            <div className="hg-category-card">
              <h3 className="hg-category-title">🥗 Food Suitable for Your Health</h3>
              <p className="hg-category-desc">
                Foods that can fit more often into a balanced diet, while still considering
                appropriate portions.
              </p>
              <button
                type="button"
                className="hg-explore-btn hg-btn-green"
                onClick={() => openList('recommended')}
              >
                Explore
              </button>
            </div>
            <div className="hg-category-card">
              <h3 className="hg-category-title">⚠️ Watch Your Intake</h3>
              <p className="hg-category-desc">
                Foods that may need portion control, limitation, or avoidance depending on the
                condition.
              </p>
              <button
                type="button"
                className="hg-explore-btn hg-btn-red"
                onClick={() => openList('limit')}
              >
                Explore
              </button>
            </div>
          </div>
        </div>

        <div id="hg-list-view" style={{ display: isListVisible ? 'block' : 'none' }}>
          <button
            type="button"
            className="pill-btn active"
            style={{ marginBottom: '16px' }}
            onClick={closeToCategory}
          >
            ← Back to Categories
          </button>

          <h2 id="hg-list-title" style={{ marginBottom: '16px', textAlign: 'center' }}>
            {listTitle}
          </h2>

          <div className="search-container">
            <input
              type="text"
              id="hg-search-input"
              className="input-field search-bar"
              placeholder="Search foods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="food-list" id="hg-food-list" data-tab={selectedTab || undefined}>
            {isListVisible && filteredItems.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>
                No foods found in this category.
              </div>
            )}

            {isListVisible &&
              filteredItems.map((item) => {
                const tabClass =
                  selectedTab === 'recommended' ? 'food-recommended' : 'food-limit';
                const actionClass =
                  item.action && item.action.toLowerCase() === 'avoid'
                    ? 'action-avoid'
                    : 'action-limit';

                return (
                  <div key={`${selectedCondition}-${selectedTab}-${item.name}`} className={`guide-food-card ${tabClass}`}>
                    <div className="guide-food-header">
                      <div className="guide-food-name">{item.name}</div>
                      {item.action && (
                        <span className={`guide-food-action ${actionClass}`}>{item.action}</span>
                      )}
                    </div>
                    <div className="guide-food-stats">
                      <div className="guide-stat">
                        <strong>Serving:</strong> {item.serving}
                      </div>
                      <div className="guide-stat">
                        <strong>Calories:</strong> {item.calories}
                      </div>
                    </div>
                    <div className="guide-food-note">
                      {item.reason ? (
                        <>
                          <span style={{ fontWeight: 600 }}>Reason:</span> {item.reason}
                        </>
                      ) : (
                        <>
                          <span style={{ fontWeight: 600 }}>Note:</span> {item.note}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </main>
    </div>
  );
}
