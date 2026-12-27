import { useEffect, useMemo, useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import { getTodayDateString } from '../../../core/utils/storage.js';
import {
  MEAL_CATEGORIES,
  buildSortedFoodHistoryDays,
  calculateFoodLogTotals,
} from '../utils/foodLog.js';
import AddFoodModal from './AddFoodModal.jsx';

export default function DailyFoodLogView({ onNavigate }) {
  const {
    dailyFoodLog,
    foodHistoryLogs,
    foodLogLoading,
    foodLogSaving,
    foodLogError,
    addFoodEntry,
    removeFoodEntry,
    refreshFoodLog,
  } = useAppData();

  const [modalMealType, setModalMealType] = useState(null);
  const [deletingEntryId, setDeletingEntryId] = useState(null);
  const [actionError, setActionError] = useState('');

  // Refresh Food Log & trigger date-rollover check when entering this screen
  useEffect(() => {
    refreshFoodLog();
  }, [refreshFoodLog]);

  const activeDateStr = dailyFoodLog?.date || getTodayDateString();

  const { mealTotals, dailyTotal } = useMemo(
    () => calculateFoodLogTotals(dailyFoodLog),
    [dailyFoodLog]
  );

  const historyDays = useMemo(
    () => buildSortedFoodHistoryDays(foodHistoryLogs, activeDateStr),
    [foodHistoryLogs, activeDateStr]
  );

  function handleOpenModal(mealType) {
    setActionError('');
    setModalMealType(mealType);
  }

  function handleCloseModal() {
    setModalMealType(null);
  }

  async function handleRemove(mealType, entryId) {
    if (deletingEntryId) return;
    setActionError('');
    setDeletingEntryId(entryId);
    try {
      const res = await removeFoodEntry(mealType, entryId);
      if (res && !res.success && res.error) {
        setActionError(res.error);
      }
    } finally {
      setDeletingEntryId(null);
    }
  }

  const visibleError = actionError || foodLogError || '';

  return (
    <div id="daily-calorie-log" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={() => onNavigate('home-screen')}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">Daily Food Log</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        {foodLogLoading && (
          <p
            style={{
              textAlign: 'center',
              color: 'var(--secondary-text, #738581)',
              marginBottom: '12px',
              fontSize: '0.9rem',
            }}
          >
            Loading food log...
          </p>
        )}

        {visibleError && (
          <p
            style={{
              color: 'var(--error, #C45F59)',
              marginBottom: '12px',
              fontWeight: 500,
              fontSize: '0.9rem',
              textAlign: 'center',
            }}
          >
            {visibleError}
          </p>
        )}

        {/* Summary Header */}
        <div className="summary-card">
          <div className="summary-item highlight" style={{ flex: 1, alignItems: 'center' }}>
            <span className="summary-label">Today&apos;s Total Calories</span>
            <span className="summary-value" id="daily-total-calories">
              {dailyTotal}
            </span>
            <span className="summary-label">kcal</span>
          </div>
        </div>

        {/* Four Meal Cards (Breakfast, Lunch, Dinner, Snacks) */}
        {MEAL_CATEGORIES.map(({ key, label }) => {
          const entries = Array.isArray(dailyFoodLog?.[key]) ? dailyFoodLog[key] : [];
          return (
            <div key={key} className="section-card meal-card">
              <div className="section-header">
                <h3 className="section-title">{label}</h3>
                <span className="meal-calories" id={`${key}-total`}>
                  {mealTotals[key]} kcal
                </span>
              </div>
              <div className="food-log-list" id={`${key}-list`}>
                {entries.map((entry) => (
                  <div key={entry.id} className="food-log-item">
                    <div className="food-log-info">
                      <div className="food-log-name">{entry.name}</div>
                      <div className="food-log-details">{entry.grams}g</div>
                    </div>
                    <div className="food-log-calories">{entry.calories} kcal</div>
                    <button
                      type="button"
                      className="remove-btn"
                      title="Remove"
                      disabled={deletingEntryId === entry.id}
                      onClick={() => handleRemove(key, entry.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="text-btn add-food-btn"
                onClick={() => handleOpenModal(key)}
              >
                + Add Food
              </button>
            </div>
          );
        })}

        {/* Food History Section (Positioned directly below Snacks) */}
        <div className="section-card" id="food-history-section">
          <div className="section-header">
            <h3 className="section-title">Food History</h3>
          </div>

          {historyDays.length === 0 ? (
            <div className="empty-state" id="food-history-empty-state">
              <div className="empty-icon">🍽️</div>
              <p style={{ fontWeight: 500, color: 'var(--text-main)' }}>No food history yet.</p>
              <p className="coming-soon-text" style={{ marginTop: '4px' }}>
                Logged foods from previous days will appear here.
              </p>
            </div>
          ) : (
            <div
              id="food-history-container"
              className="food-history-container"
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              {historyDays.map((day) => (
                <div key={day.dateKey} className="history-day-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid var(--border-color)',
                      paddingBottom: '8px',
                      marginBottom: '8px',
                    }}
                  >
                    <div
                      className="history-date"
                      style={{
                        marginBottom: 0,
                        fontSize: '1rem',
                        color: 'var(--primary-text, #243635)',
                        fontWeight: 700,
                      }}
                    >
                      📅 {day.heading}
                    </div>
                    <span
                      className="nutrition-badge"
                      style={{
                        background: 'var(--secondary-bg, #EAF2EF)',
                        color: 'var(--primary, #164E56)',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-pill)',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        border: '1px solid var(--border, #DCE8E4)',
                      }}
                    >
                      {day.dayTotal} kcal
                    </span>
                  </div>

                  <div className="history-day-meals">
                    {day.meals.map((mealGroup) => (
                      <div
                        key={mealGroup.key}
                        className="history-meal-group"
                        style={{ marginTop: '8px' }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '4px',
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 600,
                              fontSize: '0.85rem',
                              color: 'var(--text-muted)',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}
                          >
                            {mealGroup.label}
                          </span>
                          <span
                            style={{
                              fontSize: '0.85rem',
                              color: 'var(--text-muted)',
                              fontWeight: 500,
                            }}
                          >
                            {mealGroup.mealTotal} kcal
                          </span>
                        </div>
                        <div className="food-log-list" style={{ marginBottom: '4px' }}>
                          {mealGroup.entries.map((entry) => (
                            <div
                              key={entry.id}
                              className="food-log-item history-food-item"
                              style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.6)',
                                marginBottom: '4px',
                              }}
                            >
                              <div className="food-log-info">
                                <div className="food-log-name">{entry.name}</div>
                                <div className="food-log-details">{entry.grams}g</div>
                              </div>
                              <div className="food-log-calories">{entry.calories} kcal</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="history-total" style={{ marginTop: '8px' }}>
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        color: 'var(--primary-text, #243635)',
                      }}
                    >
                      Daily Calorie Total
                    </span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: 'var(--primary, #164E56)',
                        fontSize: '0.95rem',
                      }}
                    >
                      {day.dayTotal} kcal
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <AddFoodModal
        isOpen={Boolean(modalMealType)}
        mealType={modalMealType}
        isSaving={foodLogSaving}
        onClose={handleCloseModal}
        onSubmitFood={addFoodEntry}
      />
    </div>
  );
}
