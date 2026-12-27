import { useMemo, useState } from 'react';
import { getCategoryEmoji } from '../../../core/data/foodDatabase.js';
import {
  DIET_HABIT_OPTIONS,
  DIET_HABIT_TITLES,
  getDietHabitFoods,
} from '../data/dietHabitsData.js';

export default function DietHabitsView({ onNavigate }) {
  const [selectedDiet, setSelectedDiet] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const displayedFoods = useMemo(
    () => getDietHabitFoods(selectedDiet, searchQuery),
    [selectedDiet, searchQuery]
  );

  function openDietHabitsList(categoryType) {
    setSelectedDiet(categoryType);
    setSearchQuery('');
  }

  function closeDietHabitsList() {
    setSelectedDiet('');
    setSearchQuery('');
  }

  function handleBackToDashboard() {
    closeDietHabitsList();
    onNavigate('home-screen');
  }

  const isListVisible = Boolean(selectedDiet);
  const listTitle = selectedDiet ? DIET_HABIT_TITLES[selectedDiet] || 'Category' : 'Category';
  const dietClass = selectedDiet === 'lose-weight' ? 'card-diet-lose' : 'card-diet-gain';

  return (
    <div id="diet-habits-view" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={handleBackToDashboard}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">Diet-Friendly Habits</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div id="dh-main-view" style={{ display: isListVisible ? 'none' : 'block' }}>
          <div className="hg-category-cards-container">
            {DIET_HABIT_OPTIONS.map((option) => (
              <div key={option.id} className="hg-category-card">
                <h3 className="hg-category-title">{option.title}</h3>
                <p className="hg-category-desc">{option.desc}</p>
                <button
                  type="button"
                  className="hg-explore-btn hg-btn-green"
                  onClick={() => openDietHabitsList(option.id)}
                >
                  Explore
                </button>
              </div>
            ))}
          </div>
        </div>

        <div id="dh-list-view" style={{ display: isListVisible ? 'block' : 'none' }}>
          <button
            type="button"
            className="pill-btn active"
            style={{ marginBottom: '16px' }}
            onClick={closeDietHabitsList}
          >
            ← Back to Options
          </button>

          <h2 id="dh-list-title" style={{ marginBottom: '16px', textAlign: 'center' }}>
            {listTitle}
          </h2>

          <div className="search-container">
            <input
              type="text"
              id="dh-search-input"
              className="input-field search-bar"
              placeholder="Search foods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div
            className="food-list"
            id="dh-food-list"
            data-diet={selectedDiet || undefined}
          >
            {isListVisible &&
              displayedFoods.map((food) => (
                <div key={food.id} className={`food-card ${dietClass}`}>
                  <div className="food-image-area">
                    <span className="food-emoji">{getCategoryEmoji(food.category)}</span>
                  </div>
                  <div className="food-info-area">
                    <h3 className="food-name">{food.name}</h3>
                    <p className="food-method">{food.description || ''}</p>
                    <div
                      className="food-nutrition"
                      style={{
                        marginTop: '4px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <span className="nutrition-badge">Per 100g</span>
                        <span className="calorie-text">{food.caloriesPer100g} kcal</span>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--secondary-text, #738581)' }}>
                        <strong>Suggested Serving:</strong> {food.servingSize}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>
    </div>
  );
}
