import { useEffect, useMemo, useRef, useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import { useAuth } from '../../../core/context/AuthContext.jsx';
import { foodDatabase } from '../../../core/data/foodDatabase.js';
import {
  DIET_MEAL_ORDER,
  buildDietPlan,
  calculateDietFoodCalories,
  calculateTotalAvailableCalories,
  editPantryFoodList,
  getUnallocatedPantryFoods,
  mergePantryFoodList,
  removePantryFoodList,
} from '../utils/dietPlanner.js';
import { getBangladeshDate } from '../../../core/utils/storage.js';
import PantryFoodModal from './PantryFoodModal.jsx';

export default function DietPlannerView({ onNavigate }) {
  const { authSession } = useAuth();
  const {
    pantryFoods,
    updatePantryFoods,
    bmrTarget,
    manualTarget,
    setManualTargetValue,
    targetSource,
    setActiveTargetSource,
    todayDietPlan,
    dietPlanLoading,
    dietPlanSaving,
    dietPlanError,
    saveDietPlan,
    resetDietPlannerNewDay,
    refreshDietPlan,
  } = useAppData();

  const [manualInput, setManualInput] = useState(() =>
    manualTarget > 0 ? String(manualTarget) : ''
  );
  const [pantryModalOpen, setPantryModalOpen] = useState(false);
  const [editingPantryItem, setEditingPantryItem] = useState(null);
  const [justAddedPantry, setJustAddedPantry] = useState(false);
  const [newDayConfirmOpen, setNewDayConfirmOpen] = useState(false);
  const [validationStatusError, setValidationStatusError] = useState('');
  const [localGeneratedRecord, setLocalGeneratedRecord] = useState(null);

  const activeUserKey = authSession?.id || 'guest';
  const prevUserKeyRef = useRef(activeUserKey);
  const restoredPlanStampRef = useRef(null);

  // Refresh today's saved plan (Asia/Dhaka date rollover) when entering Diet Planner
  useEffect(() => {
    refreshDietPlan();
  }, [refreshDietPlan]);

  // Clear local fallback plan immediately when switching accounts or signing out
  useEffect(() => {
    if (prevUserKeyRef.current !== activeUserKey) {
      prevUserKeyRef.current = activeUserKey;
      restoredPlanStampRef.current = null;
      setLocalGeneratedRecord(null);
      setValidationStatusError('');
    }
  }, [activeUserKey]);

  // Keep manual input synced when manualTarget clears or updates externally
  useEffect(() => {
    setManualInput(manualTarget > 0 ? String(manualTarget) : '');
  }, [manualTarget]);

  // Reset transient "Added" button badge if pantry is cleared manually or after 24h auto-reset
  useEffect(() => {
    if (pantryFoods.length === 0) {
      setJustAddedPantry(false);
    }
  }, [pantryFoods.length]);

  // Restore saved plan target display/source when todayDietPlan loads from Supabase or Guest storage
  useEffect(() => {
    if (!todayDietPlan || !todayDietPlan.plan_data) {
      restoredPlanStampRef.current = null;
      return;
    }

    const bdToday = getBangladeshDate();
    if (todayDietPlan.plan_date !== bdToday) {
      return;
    }

    const stamp = `${activeUserKey}|${todayDietPlan.plan_date}|${todayDietPlan.updated_at || ''}|${todayDietPlan.planned_calories}`;
    if (restoredPlanStampRef.current === stamp) return;
    restoredPlanStampRef.current = stamp;

    const savedSource = todayDietPlan.plan_data.targetSource;
    const savedTarget = Number(todayDietPlan.target_calories);

    // Preserve an active BMR source when a live BMR target exists so an older manual plan
    // does not override a newly calculated BMR Goal target.
    if (savedSource === 'manual' && targetSource === 'manual' && savedTarget > 0) {
      setManualInput((prev) => (prev === '' ? String(savedTarget) : prev));
    }

    setLocalGeneratedRecord(null);
    setValidationStatusError('');
  }, [activeUserKey, targetSource, todayDietPlan]);

  const pantryItemsDetailed = useMemo(() => {
    const list = [];
    (Array.isArray(pantryFoods) ? pantryFoods : []).forEach((item) => {
      const food = foodDatabase.find((f) => f.id === item.foodId);
      if (!food) return;
      const kcal = calculateDietFoodCalories(food.caloriesPer100g, item.availableGrams);
      list.push({
        ...item,
        food,
        kcal,
      });
    });
    return list;
  }, [pantryFoods]);

  const totalAvailableKcal = useMemo(
    () => calculateTotalAvailableCalories(pantryFoods),
    [pantryFoods]
  );

  function handleSwitchToManual() {
    setActiveTargetSource('manual');
  }

  function handleSwitchToBmr() {
    setActiveTargetSource('bmr');
  }

  function handleManualInputChange(event) {
    const raw = event.target.value;
    setManualInput(raw);
    setManualTargetValue(raw);
  }

  function handleOpenAddPantry() {
    setEditingPantryItem(null);
    setJustAddedPantry(false);
    setPantryModalOpen(true);
  }

  function handleOpenEditPantry(item) {
    setEditingPantryItem(item);
    setPantryModalOpen(true);
  }

  function handleAddPantryFood({ foodId, grams }) {
    updatePantryFoods((prev) => mergePantryFoodList(prev, { foodId, grams }));
    setPantryModalOpen(false);
    setJustAddedPantry(true);
  }

  function handleSavePantryEdit({ foodId, grams }) {
    updatePantryFoods((prev) => editPantryFoodList(prev, { foodId, grams }));
    setPantryModalOpen(false);
    setEditingPantryItem(null);
  }

  function handleRemovePantryFood(foodId) {
    updatePantryFoods((prev) => removePantryFoodList(prev, foodId));
  }

  async function handleGeneratePlan() {
    if (dietPlanSaving) return;

    setValidationStatusError('');
    let resolvedManual = manualTarget;
    if (targetSource === 'manual') {
      const parsed = parseInt(manualInput, 10);
      resolvedManual = !isNaN(parsed) && parsed > 0 ? parsed : 0;
      setManualTargetValue(manualInput);
    }

    const activeTarget = targetSource === 'bmr' ? displayedBmrTarget : resolvedManual;
    const result = buildDietPlan({
      availableFoods: pantryFoods,
      plannerTarget: activeTarget,
      targetSource,
    });

    if (!result.ok) {
      setLocalGeneratedRecord(null);
      setValidationStatusError(result.error);
      return;
    }

    const bdToday = getBangladeshDate();
    const { planPayload } = result;

    // Immediately show generated plan even if cloud save fails
    setLocalGeneratedRecord({
      plan_date: bdToday,
      target_calories: planPayload.targetCalories,
      planned_calories: planPayload.plannedCalories,
      calorie_difference: planPayload.calorieDifference,
      target_status: planPayload.targetStatus,
      plan_data: planPayload,
    });

    await saveDietPlan(planPayload);
  }

  function handleExecuteNewDay() {
    resetDietPlannerNewDay();
    setLocalGeneratedRecord(null);
    setValidationStatusError('');
    setManualInput('');
    setJustAddedPantry(false);
    setNewDayConfirmOpen(false);
  }

  // Active plan to display: localGeneratedRecord takes immediate precedence on generation,
  // otherwise todayDietPlan if matching Asia/Dhaka today's date
  const bdToday = getBangladeshDate();
  const activePlanRecord = useMemo(() => {
    if (validationStatusError) return null;
    if (localGeneratedRecord && localGeneratedRecord.plan_date === bdToday) {
      return localGeneratedRecord;
    }
    if (todayDietPlan && todayDietPlan.plan_date === bdToday && todayDietPlan.plan_data) {
      return todayDietPlan;
    }
    return null;
  }, [bdToday, localGeneratedRecord, todayDietPlan, validationStatusError]);

  // Derive rendered target/summary/meals/suggestions for activePlanRecord
  const displayedPlan = useMemo(() => {
    if (!activePlanRecord || !activePlanRecord.plan_data) return null;
    const targetCalories = Math.round(Number(activePlanRecord.target_calories));
    const plannedCalories = Math.round(Number(activePlanRecord.planned_calories));
    const calorieDiff = Math.round(Number(activePlanRecord.calorie_difference));
    const targetStatus =
      activePlanRecord.target_status ||
      (Math.abs(calorieDiff) <= 50 ? 'met' : calorieDiff < -50 ? 'under' : 'over');
    const meals = activePlanRecord.plan_data.meals || {};
    const suggestedAdditions = activePlanRecord.plan_data.suggestedAdditions || null;
    const balanceWarnings = Array.isArray(activePlanRecord.plan_data.balanceWarnings)
      ? activePlanRecord.plan_data.balanceWarnings
      : [];

    const mealSections = DIET_MEAL_ORDER.map((mealName) => {
      const rawItems = Array.isArray(meals[mealName]) ? meals[mealName] : [];
      const isOptionalSnack = mealName === 'Snack';

      let mealKcal = 0;
      const items = rawItems.map((item, idx) => {
        const food = foodDatabase.find((f) => f.id === item.foodId);
        const foodName = food ? food.name : item.name || 'Food Item';
        const calsPer100g = food ? food.caloriesPer100g : item.caloriesPer100g || 0;
        const kcals = calculateDietFoodCalories(calsPer100g, item.allocatedGrams);
        mealKcal += kcals;

        return {
          key: `${mealName}-${item.foodId}-${idx}`,
          name: foodName,
          grams: Math.round(item.allocatedGrams),
          kcals: Math.round(kcals),
        };
      });

      return {
        mealName: isOptionalSnack ? 'Snacks (Optional)' : mealName,
        isOptionalSnack,
        mealKcal: Math.round(mealKcal),
        items,
      };
    });

    const unallocatedFoods = Array.isArray(activePlanRecord.plan_data.unallocatedFoods)
      ? activePlanRecord.plan_data.unallocatedFoods
      : pantryFoods.length > 0
      ? getUnallocatedPantryFoods(pantryFoods, meals, targetCalories, plannedCalories)
      : [];

    return {
      targetCalories,
      plannedCalories,
      calorieDiff,
      targetStatus,
      mealSections,
      balanceWarnings,
      unallocatedFoods,
      suggestedAdditions:
        Array.isArray(suggestedAdditions) && suggestedAdditions.length > 0
          ? suggestedAdditions
          : null,
    };
  }, [activePlanRecord, pantryFoods]);

  // Always use the latest live bmrTarget when 'bmr' is selected so older saved plans
  // never display or override an outdated BMR calorie target.
  const displayedBmrTarget = bmrTarget > 0 ? bmrTarget : 0;
  const parsedManualInput = parseInt(manualInput, 10);
  const resolvedManualDisplayTarget =
    !isNaN(parsedManualInput) && parsedManualInput > 0 ? parsedManualInput : manualTarget;
  const currentPlannerTarget =
    targetSource === 'bmr' ? displayedBmrTarget : resolvedManualDisplayTarget;
  const isPlanTargetStale = Boolean(
    displayedPlan &&
      (currentPlannerTarget <= 0 || displayedPlan.targetCalories !== currentPlannerTarget)
  );

  return (
    <div id="diet-planner" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={() => onNavigate('home-screen')}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">Personalized Diet Plan</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div className="section-card" style={{ marginBottom: 'var(--spacing-md)' }}>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: 'var(--text-muted)' }}>
            Tell NutriCare what food you currently have, and NutriCare will help you plan how to use
            it based on your daily calorie target.
          </p>
        </div>

        {/* DAILY CALORIE TARGET */}
        <div className="result-card" style={{ marginBottom: 'var(--spacing-sm)' }}>
          <p className="result-label" style={{ marginBottom: '12px' }}>
            Your Daily Target
          </p>

          <div
            id="target-display-bmr"
            style={{ display: targetSource === 'bmr' ? 'block' : 'none' }}
          >
            <h2 className="result-value" id="diet-planning-target">
              {displayedBmrTarget > 0 ? displayedBmrTarget : '--'} <span>kcal/day</span>
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Source: Calculated from BMR/TDEE
            </p>
            <button
              type="button"
              className="text-btn"
              style={{ marginTop: '12px', fontSize: '0.9rem' }}
              onClick={handleSwitchToManual}
            >
              Use a manual target instead
            </button>
            <p
              id="bmr-target-missing-msg"
              style={{
                display: displayedBmrTarget > 0 ? 'none' : 'block',
                color: 'var(--warning, #D49A45)',
                fontSize: '0.9rem',
                marginTop: '8px',
                fontWeight: 600,
              }}
            >
              No BMR target found. Please calculate your BMR first or enter a manual target.
            </p>
          </div>

          <div
            id="target-display-manual"
            style={{
              display: targetSource === 'manual' ? 'flex' : 'none',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div className="input-group" style={{ marginBottom: '8px', width: '100%', maxWidth: '250px' }}>
              <input
                type="number"
                id="manual-target-input"
                className="input-field"
                placeholder="e.g. 2150"
                style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: 600 }}
                value={manualInput}
                onChange={handleManualInputChange}
              />
            </div>
            <span style={{ fontWeight: 500, color: 'var(--text-muted)', marginBottom: '12px' }}>
              kcal/day
            </span>
            <button
              type="button"
              className="text-btn"
              style={{ fontSize: '0.9rem' }}
              onClick={handleSwitchToBmr}
            >
              Use BMR/TDEE target instead
            </button>
          </div>
        </div>

        {/* AVAILABLE FOOD INPUT & SELECTED FOODS */}
        <div className="section-card meal-card">
          <div className="section-header">
            <h3 className="section-title">Available Foods</h3>
          </div>

          <div
            className="empty-state"
            id="pantry-empty-state"
            style={{ display: pantryItemsDetailed.length === 0 ? 'block' : 'none' }}
          >
            <div className="empty-icon">🍽️</div>
            <p style={{ fontWeight: 500, color: 'var(--text-main)' }}>No foods added yet.</p>
            <p className="coming-soon-text" style={{ marginTop: '4px' }}>
              Add the foods you currently have.
            </p>
          </div>

          <div
            className="food-log-list"
            id="pantry-list"
            style={{ display: pantryItemsDetailed.length === 0 ? 'none' : 'block' }}
          >
            {pantryItemsDetailed.map((item) => (
              <div key={item.foodId} className="food-log-item">
                <div className="food-log-info">
                  <div className="food-log-name">{item.food.name}</div>
                  <div className="food-log-details">
                    {item.availableGrams}g • {item.food.category}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="food-log-calories">{Math.round(item.kcal)} kcal</div>
                  <button
                    type="button"
                    className="text-btn"
                    style={{ padding: '2px 6px', fontSize: '0.85rem' }}
                    onClick={() => handleOpenEditPantry(item)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemovePantryFood(item.foodId)}
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className={justAddedPantry ? 'primary-btn' : 'text-btn add-food-btn'}
            id="open-pantry-btn"
            style={
              justAddedPantry
                ? {
                    background: 'var(--secondary-bg, #EAF2EF)',
                    backgroundImage: 'none',
                    backgroundColor: 'var(--secondary-bg, #EAF2EF)',
                    color: 'var(--primary, #164E56)',
                    fontWeight: 700,
                    border: '1.5px solid var(--accent, #79B5A7)',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    textDecoration: 'none',
                  }
                : undefined
            }
            onClick={handleOpenAddPantry}
          >
            {justAddedPantry ? '✓ Added' : '+ Add Food'}
          </button>
        </div>

        {/* Pre-generate Summary */}
        <div
          className="summary-card"
          id="pre-generate-summary"
          style={{
            display: pantryItemsDetailed.length > 0 ? 'flex' : 'none',
            marginBottom: 'var(--spacing-md)',
          }}
        >
          <div className="summary-item">
            <span className="summary-label">Items</span>
            <span className="summary-value" id="pre-summary-items">
              {pantryItemsDetailed.length}
            </span>
          </div>
          <div className="summary-item highlight">
            <span className="summary-label">Available</span>
            <span className="summary-value" id="pre-summary-calories">
              {Math.round(totalAvailableKcal)}
            </span>
            <span className="summary-label">kcal</span>
          </div>
        </div>

        <button
          type="button"
          className="primary-btn"
          id="generate-plan-btn"
          style={{ width: '100%', margin: 'var(--spacing-lg) 0' }}
          disabled={dietPlanSaving}
          onClick={handleGeneratePlan}
        >
          {dietPlanSaving ? 'Generating...' : 'Generate My Diet Plan'}
        </button>

        <button
          type="button"
          className="text-btn"
          id="new-day-btn"
          style={{
            width: '100%',
            color: 'var(--primary, #164E56)',
            fontWeight: 700,
            padding: '12px',
            marginBottom: 'var(--spacing-lg)',
            border: '1.5px solid var(--border, #DCE8E4)',
            borderRadius: '12px',
            background: 'var(--secondary-bg, #EAF2EF)',
          }}
          onClick={() => setNewDayConfirmOpen(true)}
        >
          New Day
        </button>

        {dietPlanLoading && (
          <p
            style={{
              textAlign: 'center',
              color: 'var(--secondary-text, #738581)',
              marginBottom: '12px',
              fontSize: '0.9rem',
            }}
          >
            Loading saved plan...
          </p>
        )}

        {/* GENERATED PLAN STATUS */}
        <div id="diet-plan-status" style={{ marginBottom: 'var(--spacing-md)' }}>
          {validationStatusError && (
            <div className="planner-status planner-status-insufficient">
              {validationStatusError}
            </div>
          )}

          {!validationStatusError && displayedPlan && (
            <>
              {isPlanTargetStale && (
                <div
                  id="diet-plan-stale-notice"
                  className="planner-status planner-status-warning"
                  style={{ marginBottom: '10px' }}
                >
                  {currentPlannerTarget > 0
                    ? `Note: The saved meal plan below was generated for an older target (${displayedPlan.targetCalories} kcal). Your current target is ${currentPlannerTarget} kcal — click "Generate My Diet Plan" to update it.`
                    : `Note: The saved meal plan below was generated for ${displayedPlan.targetCalories} kcal, which does not match your current target setting.`}
                </div>
              )}

              {displayedPlan.targetStatus === 'met' && (
                <div className="planner-status planner-status-success">
                  Target reached! Your planned food calories{' '}
                  {displayedPlan.calorieDiff === 0
                    ? 'perfectly matches'
                    : displayedPlan.calorieDiff > 0
                    ? `is within +${displayedPlan.calorieDiff} kcal of`
                    : `is within ${displayedPlan.calorieDiff} kcal of`}{' '}
                  your daily target ({displayedPlan.targetCalories} kcal).
                </div>
              )}

              {displayedPlan.targetStatus === 'under' && (
                <div className="planner-status planner-status-insufficient">
                  Your planned food calories are below your daily target by{' '}
                  {Math.abs(displayedPlan.calorieDiff)} kcal.
                </div>
              )}

              {displayedPlan.targetStatus === 'over' && (
                <div className="planner-status planner-status-warning">
                  Your planned food calories exceed your daily target by{' '}
                  {displayedPlan.calorieDiff} kcal.
                </div>
              )}

              {displayedPlan.balanceWarnings.length > 0 && (
                <div
                  id="diet-plan-balance-warnings"
                  className="planner-status planner-status-warning"
                  style={{ marginTop: '10px', textAlign: 'left' }}
                >
                  {displayedPlan.balanceWarnings.map((msg, idx) => (
                    <div key={idx} style={{ marginBottom: idx < displayedPlan.balanceWarnings.length - 1 ? '4px' : 0 }}>
                      • {msg}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {dietPlanError && (
            <div
              style={{
                fontSize: '0.85rem',
                color: '#e74c3c',
                textAlign: 'center',
                marginTop: '8px',
              }}
            >
              {dietPlanError}
            </div>
          )}
        </div>

        {/* GENERATED SUMMARY */}
        <div
          id="generated-plan-summary"
          style={{ display: displayedPlan ? 'block' : 'none' }}
        >
          {displayedPlan && (
            <div className="summary-card" style={{ marginBottom: 'var(--spacing-md)' }}>
              <div className="summary-item">
                <span className="summary-label">
                  {isPlanTargetStale ? 'Saved Plan Target' : 'Daily Target'}
                </span>
                <span className="summary-value">{displayedPlan.targetCalories}</span>
                <span className="summary-label">kcal</span>
              </div>
              <div className="summary-item highlight">
                <span className="summary-label">Planned Food Calories</span>
                <span className="summary-value">{displayedPlan.plannedCalories}</span>
                <span className="summary-label">kcal</span>
              </div>

              {displayedPlan.targetStatus === 'under' && (
                <div
                  className="summary-item"
                  style={{ color: 'var(--primary-text, #243635)', fontWeight: 700 }}
                >
                  <span className="summary-label">Remaining to Target</span>
                  <span className="summary-value">{Math.abs(displayedPlan.calorieDiff)}</span>
                  <span className="summary-label">kcal</span>
                </div>
              )}

              {displayedPlan.targetStatus === 'over' && (
                <div
                  className="summary-item"
                  style={{ color: 'var(--warning, #D49A45)', fontWeight: 700 }}
                >
                  <span className="summary-label">Exceeds Daily Target</span>
                  <span className="summary-value">+{displayedPlan.calorieDiff}</span>
                  <span className="summary-label">kcal</span>
                </div>
              )}

              {displayedPlan.targetStatus === 'met' && (
                <div
                  className="summary-item"
                  style={{ color: 'var(--success, #39856D)', fontWeight: 700 }}
                >
                  <span className="summary-label">Target Status</span>
                  <span
                    className="summary-value"
                    style={{ fontSize: '1.1rem', color: 'var(--success, #39856D)' }}
                  >
                    Goal Met
                  </span>
                  <span className="summary-label">
                    {displayedPlan.calorieDiff === 0
                      ? 'Exact match'
                      : displayedPlan.calorieDiff > 0
                      ? `+${displayedPlan.calorieDiff} kcal`
                      : `${displayedPlan.calorieDiff} kcal`}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* GENERATED MEAL CARDS */}
        <div id="generated-meal-plan">
          {displayedPlan &&
            displayedPlan.mealSections.map((section) => (
              <div key={section.mealName} className="section-card meal-card">
                <div className="section-header">
                  <h3 className="section-title">{section.mealName}</h3>
                  <span className="meal-calories">
                    {section.items.length > 0
                      ? `${section.mealKcal} kcal`
                      : section.isOptionalSnack
                      ? 'Optional'
                      : '0 kcal'}
                  </span>
                </div>
                {section.items.length > 0 ? (
                  <div className="food-log-list">
                    {section.items.map((item) => (
                      <div key={item.key} className="food-log-item">
                        <div className="food-log-info">
                          <div className="food-log-name">{item.name}</div>
                          <div className="food-log-details">{item.grams}g</div>
                        </div>
                        <div className="food-log-calories">{item.kcals} kcal</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
                    {section.isOptionalSnack
                      ? 'No suitable snacks assigned (optional — main meals were prioritized within your daily target).'
                      : 'No items available for this meal from the current pantry.'}
                  </p>
                )}
              </div>
            ))}
        </div>

        {/* UNALLOCATED PANTRY FOODS EXPLANATION */}
        {displayedPlan && displayedPlan.unallocatedFoods.length > 0 && (
          <div id="unallocated-pantry-foods" className="section-card">
            <div className="section-header">
              <h3 className="section-title">Not Included in This Plan</h3>
              <span className="meal-calories">{displayedPlan.unallocatedFoods.length} items</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
              These pantry items remain saved in your pantry but were omitted to stay balanced within your daily limit:
            </p>
            <div className="food-log-list">
              {displayedPlan.unallocatedFoods.map((item) => (
                <div key={item.foodId} className="food-log-item" style={{ alignItems: 'flex-start', gap: '10px' }}>
                  <div className="food-log-info" style={{ flex: '1 1 auto', minWidth: 0 }}>
                    <div className="food-log-name">{item.name}</div>
                    <div className="food-log-details" style={{ whiteSpace: 'normal', lineHeight: 1.35 }}>
                      {item.reason}
                    </div>
                  </div>
                  <div className="food-log-calories" style={{ flexShrink: 0, textAlign: 'right' }}>
                    {item.availableGrams}g ({item.kcal} kcal)
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUGGESTED ADDITIONS */}
        <div
          id="suggested-additions"
          style={{
            display: displayedPlan?.suggestedAdditions ? 'block' : 'none',
          }}
        >
          {displayedPlan?.suggestedAdditions && (
            <div className="section-card">
              <div className="section-header">
                <h3 className="section-title">Suggested Additions</h3>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                Optional additions from the Food Library to help cover your remaining calorie gap:
              </p>
              <div className="food-log-list">
                {displayedPlan.suggestedAdditions.map((item) => (
                  <div
                    key={item.name}
                    className="food-log-item"
                    style={{
                      border: '1px dashed var(--accent, #79B5A7)',
                      backgroundColor: 'var(--secondary-bg, #EAF2EF)',
                      marginBottom: '8px',
                    }}
                  >
                    <div className="food-log-info">
                      <div
                        className="food-log-name"
                        style={{ color: 'var(--primary-text, #243635)', fontWeight: 600 }}
                      >
                        {item.name}
                      </div>
                      <div
                        className="food-log-details"
                        style={{ color: 'var(--secondary-text, #738581)', fontWeight: 500 }}
                      >
                        ~{Math.round(item.grams)}g
                      </div>
                    </div>
                    <div
                      className="food-log-calories"
                      style={{ color: 'var(--primary, #164E56)', fontWeight: 700 }}
                    >
                      {Math.round(item.calories)} kcal
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* New Day Confirmation Modal */}
      <div
        id="new-day-confirm-overlay"
        className="overlay"
        style={{ display: newDayConfirmOpen ? 'flex' : 'none' }}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h3 id="new-day-confirm-title">Start a New Day</h3>
            <button
              type="button"
              className="icon-button close-modal"
              onClick={() => setNewDayConfirmOpen(false)}
            >
              x
            </button>
          </div>
          <div className="modal-body" style={{ textAlign: 'center', padding: '20px 10px' }}>
            <p
              style={{
                marginBottom: '24px',
                fontSize: '1rem',
                color: 'var(--primary-text, #1F2937)',
                lineHeight: 1.5,
              }}
            >
              Start a new day? This will clear today&apos;s foods, meal plan, and manual calorie
              target.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                type="button"
                className="secondary-btn"
                style={{
                  padding: '10px 24px',
                  border: '1.5px solid var(--border, #DCE8E4)',
                  borderRadius: '8px',
                  flex: 1,
                  color: 'var(--primary-text, #1F2937)',
                  fontWeight: 600,
                  background: 'var(--card-surface, #FFFFFF)',
                }}
                onClick={() => setNewDayConfirmOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary-btn"
                style={{
                  background: 'var(--primary, #164E56)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  border: '1px solid var(--primary, #164E56)',
                  flex: 1,
                  marginTop: 0,
                }}
                onClick={handleExecuteNewDay}
              >
                New Day
              </button>
            </div>
          </div>
        </div>
      </div>

      <PantryFoodModal
        isOpen={pantryModalOpen}
        editingItem={editingPantryItem}
        onClose={() => {
          setPantryModalOpen(false);
          setEditingPantryItem(null);
        }}
        onAddFood={handleAddPantryFood}
        onSaveEdit={handleSavePantryEdit}
      />
    </div>
  );
}
