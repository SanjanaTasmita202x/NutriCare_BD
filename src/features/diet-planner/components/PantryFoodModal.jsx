import { useEffect, useMemo, useState } from 'react';
import { foodDatabase } from '../../../core/data/foodDatabase.js';
import { searchPantrySuggestions } from '../utils/dietPlanner.js';

export default function PantryFoodModal({
  isOpen,
  editingItem,
  onClose,
  onAddFood,
  onSaveEdit,
}) {
  const [searchText, setSearchText] = useState('');
  const [selectedFoodId, setSelectedFoodId] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [grams, setGrams] = useState('');
  const [modalError, setModalError] = useState('');

  const isEditMode = Boolean(editingItem);

  const editingFoodName = useMemo(() => {
    if (!editingItem) return '';
    const food = foodDatabase.find((f) => f.id === editingItem.foodId);
    return food ? food.name : editingItem.foodId;
  }, [editingItem]);

  useEffect(() => {
    if (!isOpen) return;
    setModalError('');
    if (editingItem) {
      setSelectedFoodId(editingItem.foodId);
      setGrams(String(editingItem.availableGrams ?? ''));
      setSearchText('');
      setShowSuggestions(false);
    } else {
      setSelectedFoodId('');
      setGrams('');
      setSearchText('');
      setShowSuggestions(false);
    }
  }, [isOpen, editingItem]);

  const trimmedQuery = searchText.trim();
  const matches = useMemo(() => {
    if (!showSuggestions || !trimmedQuery || isEditMode) return [];
    return searchPantrySuggestions(trimmedQuery);
  }, [showSuggestions, trimmedQuery, isEditMode]);

  function handleSearchChange(event) {
    const val = event.target.value;
    setSearchText(val);
    // Invalidate previously selected food when search text changes
    setSelectedFoodId('');
    setModalError('');
    setShowSuggestions(Boolean(val.trim()));
  }

  function handleSelectFood(food) {
    setSearchText(food.name);
    setSelectedFoodId(food.id);
    setShowSuggestions(false);
    setModalError('');
  }

  function handleSubmit() {
    setModalError('');
    const parsedGrams = parseInt(grams, 10);

    if (isEditMode) {
      if (isNaN(parsedGrams) || parsedGrams <= 0) {
        setModalError('Please enter a valid gram amount.');
        return;
      }
      onSaveEdit({ foodId: selectedFoodId, grams: parsedGrams });
      return;
    }

    if (!selectedFoodId) {
      setModalError('Please select a food from the search suggestions.');
      return;
    }
    if (isNaN(parsedGrams) || parsedGrams <= 0) {
      setModalError('Please enter a valid gram amount.');
      return;
    }
    onAddFood({ foodId: selectedFoodId, grams: parsedGrams });
  }

  return (
    <div
      id="pantry-selector-overlay"
      className="overlay"
      style={{ display: isOpen ? 'flex' : 'none' }}
    >
      <div className="modal-content">
        <div className="modal-header">
          <h3 id="pantry-selector-title">
            {isEditMode ? 'Edit Quantity' : 'Add Available Food'}
          </h3>
          <button
            type="button"
            className="icon-button close-modal"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div
            className="input-group"
            style={{ position: 'relative', display: isEditMode ? 'none' : 'block' }}
            id="pantry-search-group"
          >
            <label htmlFor="pantry-search-input">Select Food</label>
            <input
              type="text"
              id="pantry-search-input"
              className="input-field"
              placeholder="Search food..."
              autoComplete="off"
              value={searchText}
              onChange={handleSearchChange}
            />
            <input type="hidden" id="pantry-selected-food-id" value={selectedFoodId} readOnly />
            <div
              id="pantry-food-suggestions"
              className="food-suggestions"
              style={{
                display:
                  !isEditMode && showSuggestions && trimmedQuery && matches.length > 0
                    ? 'block'
                    : 'none',
              }}
            >
              {matches.map((food) => (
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
              ))}
            </div>
          </div>

          <div
            className="input-group"
            id="pantry-edit-name-group"
            style={{ display: isEditMode ? 'block' : 'none', marginBottom: '12px' }}
          >
            <label>Food Item</label>
            <div
              id="pantry-edit-food-name"
              style={{ fontWeight: 500, fontSize: '1.1rem', color: 'var(--text-main)' }}
            >
              {editingFoodName}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="pantry-grams-input">Quantity (grams)</label>
            <input
              type="number"
              id="pantry-grams-input"
              className="input-field"
              placeholder="e.g. 150"
              value={grams}
              onChange={(e) => {
                setGrams(e.target.value);
                if (modalError) setModalError('');
              }}
            />
          </div>

          {modalError && (
            <p
              style={{
                color: 'var(--error, #C45F59)',
                marginBottom: '12px',
                fontWeight: 500,
                fontSize: '0.9rem',
              }}
            >
              {modalError}
            </p>
          )}

          <input type="hidden" id="pantry-edit-mode" value={isEditMode ? 'true' : 'false'} readOnly />
          {!isEditMode ? (
            <button type="button" className="primary-btn" id="pantry-add-btn" onClick={handleSubmit}>
              Add Food
            </button>
          ) : (
            <button
              type="button"
              className="primary-btn"
              id="pantry-save-edit-btn"
              onClick={handleSubmit}
            >
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
