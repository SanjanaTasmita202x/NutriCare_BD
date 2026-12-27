import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MEAL_TITLE_MAP,
  searchFoodLogSuggestions,
  validateFoodLogInput,
} from '../utils/foodLog.js';

export default function AddFoodModal({
  isOpen,
  mealType,
  isSaving,
  onClose,
  onSubmitFood,
}) {
  const [searchText, setSearchText] = useState('');
  const [selectedFoodId, setSelectedFoodId] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [grams, setGrams] = useState('');
  const [modalError, setModalError] = useState('');

  const isSubmittingRef = useRef(false);

  // Reset modal fields whenever opened for a meal
  useEffect(() => {
    if (isOpen) {
      setSearchText('');
      setSelectedFoodId('');
      setShowSuggestions(false);
      setGrams('');
      setModalError('');
      isSubmittingRef.current = false;
    }
  }, [isOpen, mealType]);

  const trimmedQuery = searchText.trim();
  const matches = useMemo(() => {
    if (!showSuggestions || !trimmedQuery) return [];
    return searchFoodLogSuggestions(trimmedQuery);
  }, [showSuggestions, trimmedQuery]);

  function handleSearchChange(event) {
    const nextVal = event.target.value;
    setSearchText(nextVal);
    // Invalidate previous selection when search text changes
    setSelectedFoodId('');
    setModalError('');
    setShowSuggestions(Boolean(nextVal.trim()));
  }

  function handleSelectFood(food) {
    setSearchText(food.name);
    setSelectedFoodId(food.id);
    setShowSuggestions(false);
    setModalError('');
  }

  function handleClose() {
    setModalError('');
    onClose();
  }

  async function handleAddClick() {
    if (isSubmittingRef.current || isSaving) return;
    setModalError('');

    const validation = validateFoodLogInput({
      selectedFoodId,
      gramsValue: grams,
    });

    if (!validation.ok) {
      setModalError(validation.error);
      return;
    }

    isSubmittingRef.current = true;
    try {
      const result = await onSubmitFood({
        mealType,
        food: validation.food,
        grams: validation.grams,
      });

      if (result && result.success) {
        handleClose();
      } else {
        setModalError(result?.error || 'Failed to save food entry.');
      }
    } catch {
      setModalError('An unexpected error occurred while adding food.');
    } finally {
      isSubmittingRef.current = false;
    }
  }

  const isBusy = isSaving || isSubmittingRef.current;
  const mealTitle = MEAL_TITLE_MAP[mealType] || 'Meal';

  return (
    <div
      id="food-selector-overlay"
      className="overlay"
      style={{ display: isOpen ? 'flex' : 'none' }}
    >
      <div className="modal-content">
        <div className="modal-header">
          <h3 id="food-selector-title">Add to {mealTitle}</h3>
          <button
            type="button"
            className="icon-button close-modal"
            onClick={handleClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <input type="hidden" id="current-meal-type" value={mealType || ''} readOnly />

          <div className="input-group" style={{ position: 'relative' }}>
            <label htmlFor="food-log-search-input">Select Food</label>
            <input
              type="text"
              id="food-log-search-input"
              className="input-field"
              placeholder="Search food..."
              autoComplete="off"
              value={searchText}
              onChange={handleSearchChange}
            />
            <input type="hidden" id="selected-food-id" value={selectedFoodId} readOnly />
            <div
              id="food-suggestions"
              className="food-suggestions"
              style={{
                display: showSuggestions && trimmedQuery ? 'block' : 'none',
              }}
            >
              {showSuggestions &&
                trimmedQuery &&
                (matches.length === 0 ? (
                  <div className="food-suggestion-empty">
                    No foods found for &quot;{trimmedQuery}&quot;
                  </div>
                ) : (
                  matches.map((food) => (
                    <div
                      key={food.id}
                      className="food-suggestion-item"
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSelectFood(food)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectFood(food);
                        }
                      }}
                    >
                      {food.name} ({food.caloriesPer100g} kcal/100g)
                    </div>
                  ))
                ))}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="food-grams-input">Amount (grams)</label>
            <input
              type="number"
              id="food-grams-input"
              className="input-field"
              placeholder="e.g. 150"
              value={grams}
              onChange={(e) => {
                setGrams(e.target.value);
                if (modalError) setModalError('');
              }}
            />
          </div>

          <p
            id="food-log-modal-error"
            style={{
              color: 'var(--error, #C45F59)',
              display: modalError ? 'block' : 'none',
              marginBottom: '12px',
              fontWeight: 500,
              fontSize: '0.9rem',
            }}
          >
            {modalError}
          </p>

          <button
            type="button"
            className="primary-btn"
            disabled={isBusy}
            onClick={handleAddClick}
          >
            {isBusy ? 'Adding...' : 'Add Food'}
          </button>
        </div>
      </div>
    </div>
  );
}
