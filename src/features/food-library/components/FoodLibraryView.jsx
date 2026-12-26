import { useMemo, useState } from 'react';
import {
  UI_CATEGORIES,
  UI_CUISINES,
  foodDatabase,
  getFilteredFoodItems,
  normalizeBengali,
  searchFoodItems,
  toSlug,
} from '../../../core/data/foodDatabase.js';
import FoodCard from './FoodCard.jsx';

export default function FoodLibraryView({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeCuisine, setActiveCuisine] = useState(null);
  const [activeFoodGroup, setActiveFoodGroup] = useState(null);

  const normalizedQuery = useMemo(() => normalizeBengali(searchQuery), [searchQuery]);
  const hasSearchQuery = normalizedQuery.length > 0;

  const isListVisible =
    hasSearchQuery ||
    Boolean(activeCategory) ||
    Boolean(activeCuisine) ||
    activeFoodGroup === 'global_general';

  const isGlobalSearch =
    hasSearchQuery &&
    !activeCuisine &&
    !activeCategory &&
    activeFoodGroup !== 'global_general';

  const displayedItems = useMemo(() => {
    let items = [];
    if (hasSearchQuery) {
      items = searchFoodItems(searchQuery, {
        activeCategory,
        activeCuisine,
        activeFoodGroup,
      });
    } else if (isListVisible) {
      items = getFilteredFoodItems({
        activeCategory,
        activeCuisine,
        activeFoodGroup,
      });
    }
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  }, [activeCategory, activeCuisine, activeFoodGroup, hasSearchQuery, isListVisible, searchQuery]);

  const cuisineCounts = useMemo(() => {
    const counts = {};
    UI_CUISINES.forEach((c) => {
      counts[c.name] = foodDatabase.filter((f) => f.cuisine === c.name).length;
    });
    return counts;
  }, []);

  const globalGeneralCount = useMemo(
    () => foodDatabase.filter((f) => f.foodGroup === 'global_general').length,
    []
  );

  function showCategoryView() {
    setActiveCategory(null);
    setActiveCuisine(null);
    setActiveFoodGroup(null);
    setSearchQuery('');
  }

  function handleSelectCategory(categoryId) {
    setActiveCategory(categoryId);
    setActiveCuisine(null);
    setActiveFoodGroup(null);
    setSearchQuery('');
  }

  function handleSelectCuisine(cuisineName) {
    setActiveCuisine(cuisineName);
    setActiveCategory(null);
    setActiveFoodGroup(null);
    setSearchQuery('');
  }

  function handleSelectGlobalGeneral() {
    setActiveFoodGroup('global_general');
    setActiveCuisine(null);
    setActiveCategory(null);
    setSearchQuery('');
  }

  function handleBackToDashboard() {
    showCategoryView();
    onNavigate('home-screen');
  }

  const showSelectedCategoryAttr =
    !hasSearchQuery && Boolean(activeCategory) && !activeCuisine && !activeFoodGroup;

  function handleKeyActivate(event, callback) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      callback();
    }
  }

  return (
    <div id="food-library" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={handleBackToDashboard}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">Food Library</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div className="search-container">
          <input
            type="text"
            id="food-search-input"
            className="input-field search-bar"
            placeholder="Search foods (e.g., Khichuri, Biryani)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div
          id="food-library-sections"
          style={{ display: isListVisible ? 'none' : 'block' }}
        >
          <div className="library-section-title">Food Categories</div>
          <div id="food-category-grid" className="category-grid" style={{ display: 'grid' }}>
            {UI_CATEGORIES.map((uiCat) => (
              <div
                key={uiCat.id}
                className="category-card"
                role="button"
                tabIndex={0}
                onClick={() => handleSelectCategory(uiCat.id)}
                onKeyDown={(e) => handleKeyActivate(e, () => handleSelectCategory(uiCat.id))}
              >
                <div className="category-emoji">{uiCat.icon}</div>
                <div className="category-name">{uiCat.id}</div>
              </div>
            ))}
          </div>

          <div className="library-section-title" style={{ marginTop: '24px' }}>
            International Cuisines
          </div>
          <div id="food-cuisine-grid" className="category-grid" style={{ display: 'grid' }}>
            {UI_CUISINES.map((cuisine) => {
              const slug = toSlug(cuisine.name);
              return (
                <div
                  key={cuisine.id}
                  className={`cuisine-card cuisine-${slug}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectCuisine(cuisine.name)}
                  onKeyDown={(e) => handleKeyActivate(e, () => handleSelectCuisine(cuisine.name))}
                >
                  <div className="cuisine-emoji">{cuisine.icon}</div>
                  <div className="cuisine-name">{cuisine.name}</div>
                  <div className="cuisine-count">{cuisineCounts[cuisine.name] || 0} foods</div>
                </div>
              );
            })}
          </div>

          <div id="food-global-general-section">
            <div className="library-section-title" style={{ marginTop: '24px' }}>
              Global &amp; General Foods
            </div>
            <div
              id="food-global-general-grid"
              className="category-grid"
              style={{ gridTemplateColumns: '1fr' }}
            >
              <div
                className="category-card global-general-card"
                role="button"
                tabIndex={0}
                onClick={handleSelectGlobalGeneral}
                onKeyDown={(e) => handleKeyActivate(e, handleSelectGlobalGeneral)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    width: '100%',
                  }}
                >
                  <div
                    className="category-emoji"
                    style={{
                      fontSize: '2.2rem',
                      minWidth: '54px',
                      height: '54px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#FFFFFF',
                      borderRadius: '50%',
                      border: '1.5px solid var(--accent, #79B5A7)',
                    }}
                  >
                    🌐
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <div
                        className="category-name"
                        style={{
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          color: 'var(--primary-text, #243635)',
                        }}
                      >
                        Global &amp; General Foods
                      </div>
                      <span
                        className="cuisine-count"
                        style={{
                          background: 'var(--secondary-bg, #EAF2EF)',
                          color: 'var(--primary, #164E56)',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          padding: '3px 10px',
                          borderRadius: '12px',
                        }}
                      >
                        {globalGeneralCount} foods
                      </span>
                    </div>
                    <div
                      className="global-general-desc"
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--secondary-text, #738581)',
                        marginTop: '4px',
                        lineHeight: 1.35,
                      }}
                    >
                      Fitness staples, commercial drinks, smoothies, non-regional bakery items and
                      general ingredients.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          id="back-to-categories-btn"
          type="button"
          className="pill-btn active"
          style={{ display: isListVisible ? 'inline-block' : 'none', marginBottom: '16px' }}
          onClick={showCategoryView}
        >
          ← Back to Food Library
        </button>

        <div
          className="food-list"
          id="food-library-list"
          style={{ display: isListVisible ? 'flex' : 'none' }}
          data-selected-category={showSelectedCategoryAttr ? activeCategory : undefined}
        >
          {isListVisible && displayedItems.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '40px 16px',
                color: 'var(--secondary-text, #738581)',
                width: '100%',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🔍</div>
              <div
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: 'var(--primary-text, #243635)',
                }}
              >
                No foods found
              </div>
              <div
                style={{
                  fontSize: '0.9rem',
                  marginTop: '4px',
                  color: 'var(--secondary-text, #738581)',
                }}
              >
                Try searching with a different English or Bengali food name
              </div>
            </div>
          )}

          {isListVisible &&
            displayedItems.map((food) => (
              <FoodCard key={food.id} food={food} isGlobalSearch={isGlobalSearch} />
            ))}
        </div>
      </main>
    </div>
  );
}
