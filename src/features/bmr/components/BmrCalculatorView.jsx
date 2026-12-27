import { useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import {
  ACTIVITY_LEVELS,
  WEIGHT_GOALS,
  calculateBmr,
  calculateGoalPlan,
} from '../utils/bmr.js';

export default function BmrCalculatorView({ onNavigate }) {
  const {
    profile,
    logBmrCalculation,
    saveBmrTarget,
    bmrFormInputs,
    updateBmrFormField,
    bmrCalculationState,
    setBmrCalculationState,
  } = useAppData();

  const age =
    bmrFormInputs?.age !== undefined
      ? bmrFormInputs.age
      : profile?.age !== null && profile?.age !== undefined && profile?.age !== ''
      ? String(profile.age)
      : '';
  const gender =
    bmrFormInputs?.gender !== undefined
      ? bmrFormInputs.gender
      : profile?.gender === 'male' || profile?.gender === 'female'
      ? profile.gender
      : 'male';
  const height =
    bmrFormInputs?.height !== undefined
      ? bmrFormInputs.height
      : profile?.height !== null && profile?.height !== undefined && profile?.height !== ''
      ? String(profile.height)
      : '';
  const weight =
    bmrFormInputs?.weight !== undefined
      ? bmrFormInputs.weight
      : profile?.weight !== null && profile?.weight !== undefined && profile?.weight !== ''
      ? String(profile.weight)
      : '';

  const activityMultiplier =
    bmrFormInputs?.activityMultiplier !== undefined ? bmrFormInputs.activityMultiplier : '1.2';
  const goal = bmrFormInputs?.goal !== undefined ? bmrFormInputs.goal : 'lose';
  const targetWeight =
    bmrFormInputs?.targetWeight !== undefined ? bmrFormInputs.targetWeight : '';

  const bmrResult = bmrCalculationState?.bmrResult ?? null;
  const maintenanceKcal = bmrCalculationState?.maintenanceKcal ?? null;
  const goalResult = bmrCalculationState?.goalResult ?? null;
  const bmrStatus = bmrCalculationState?.bmrStatus ?? null;
  const goalStatus = bmrCalculationState?.goalStatus ?? null;

  const [bmrError, setBmrError] = useState('');
  const [goalError, setGoalError] = useState('');

  async function handleCalculateBmr() {
    setBmrError('');
    setBmrCalculationState((prev) => ({
      ...(prev && typeof prev === 'object' ? prev : {}),
      bmrStatus: null,
    }));

    const res = calculateBmr({
      age,
      gender,
      heightCm: height,
      weightKg: weight,
    });

    if (!res.ok) {
      setBmrError(res.error);
      return;
    }

    if (res.age < 18) {
      setBmrCalculationState((prev) => ({
        ...(prev && typeof prev === 'object' ? prev : {}),
        bmrResult: res.bmrRounded,
        bmrStatus: {
          type: 'info',
          text: 'Calculation complete (Cloud logging is skipped for ages under 18).',
        },
      }));
      return;
    }

    setBmrCalculationState((prev) => ({
      ...(prev && typeof prev === 'object' ? prev : {}),
      bmrResult: res.bmrRounded,
    }));

    // Log asynchronously via shared AppDataContext; status is persisted in AppDataContext
    // so navigating away mid-request does not lose the final outcome.
    await logBmrCalculation({
      age: res.age,
      gender: res.gender,
      heightCm: res.heightCm,
      weightKg: res.weightKg,
      activityMultiplier: parseFloat(activityMultiplier),
      goal: 'maintain',
      targetWeightKg: res.weightKg,
      source: 'bmr',
    });
  }

  async function handleCalculateGoal() {
    setGoalError('');
    setBmrCalculationState((prev) => ({
      ...(prev && typeof prev === 'object' ? prev : {}),
      goalStatus: null,
    }));

    const res = calculateGoalPlan({
      age,
      gender,
      heightCm: height,
      weightKg: weight,
      activityMultiplier,
      goal,
      targetWeight,
    });

    if (res.maintenanceKcal !== null && res.maintenanceKcal !== undefined) {
      setBmrCalculationState((prev) => ({
        ...(prev && typeof prev === 'object' ? prev : {}),
        maintenanceKcal: res.maintenanceKcal,
      }));
    }

    if (!res.ok) {
      setGoalError(res.error);
      return;
    }

    if (res.isMinor) {
      setBmrCalculationState((prev) => ({
        ...(prev && typeof prev === 'object' ? prev : {}),
        maintenanceKcal: res.maintenanceKcal,
        goalResult: {
          assessmentText: res.assessmentText,
          caloriesText: res.caloriesText,
          progressText: res.progressText,
        },
        goalStatus: {
          type: 'info',
          text: 'Calculation complete (Cloud logging is skipped for ages under 18).',
        },
      }));
      return;
    }

    setBmrCalculationState((prev) => ({
      ...(prev && typeof prev === 'object' ? prev : {}),
      maintenanceKcal: res.maintenanceKcal,
      goalResult: {
        assessmentText: res.assessmentText,
        caloriesText: res.caloriesText,
        progressText: res.progressText,
      },
    }));

    if (res.planningTarget !== null && !isNaN(res.planningTarget)) {
      saveBmrTarget(res.planningTarget);
    }

    await logBmrCalculation({
      age: parseInt(age, 10),
      gender,
      heightCm: parseFloat(height),
      weightKg: parseFloat(weight),
      activityMultiplier: parseFloat(activityMultiplier),
      goal,
      targetWeightKg: parseFloat(res.resolvedTargetWeight),
      source: 'goal',
    });
  }

  const bmrMessageText = bmrError || bmrStatus?.text || '';
  const bmrMessageColor = bmrError
    ? 'var(--error, #C45F59)'
    : bmrStatus?.type === 'success'
    ? 'var(--success, #39856D)'
    : 'var(--secondary-text, #738581)';

  const goalMessageText = goalError || goalStatus?.text || '';
  const goalMessageColor = goalError
    ? 'var(--error, #C45F59)'
    : goalStatus?.type === 'success'
    ? 'var(--success, #39856D)'
    : 'var(--secondary-text, #738581)';

  return (
    <div id="bmr-calculator" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={() => onNavigate('home-screen')}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">BMR Calculator</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div className="input-row">
          <div className="input-group">
            <label htmlFor="bmr-age">Age</label>
            <input
              type="number"
              id="bmr-age"
              className="input-field"
              placeholder="Years"
              value={age}
              onChange={(e) => updateBmrFormField('age', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="bmr-gender">Gender</label>
            <select
              id="bmr-gender"
              className="input-field"
              value={gender}
              onChange={(e) => updateBmrFormField('gender', e.target.value)}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="bmr-height">Height (cm)</label>
          <input
            type="number"
            id="bmr-height"
            className="input-field"
            placeholder="e.g., 170"
            value={height}
            onChange={(e) => updateBmrFormField('height', e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="bmr-weight">Weight (kg)</label>
          <input
            type="number"
            id="bmr-weight"
            className="input-field"
            placeholder="e.g., 65"
            value={weight}
            onChange={(e) => updateBmrFormField('weight', e.target.value)}
          />
        </div>

        <p
          id="bmr-error"
          style={{
            color: bmrMessageColor,
            display: bmrMessageText ? 'block' : 'none',
            marginBottom: '16px',
            fontWeight: 500,
          }}
        >
          {bmrMessageText}
        </p>

        <button type="button" className="primary-btn" onClick={handleCalculateBmr}>
          Calculate BMR
        </button>

        <div className="result-card">
          <p className="result-label">Your Daily BMR</p>
          <h2 className="result-value" id="bmr-result-value">
            {bmrResult !== null ? bmrResult : '--'} <span>kcal</span>
          </h2>
        </div>

        <hr className="section-divider" />

        <div className="input-group">
          <label htmlFor="bmr-activity">Activity Level</label>
          <select
            id="bmr-activity"
            className="input-field"
            value={activityMultiplier}
            onChange={(e) => updateBmrFormField('activityMultiplier', e.target.value)}
          >
            {ACTIVITY_LEVELS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="secondary-result">
          <p className="result-label">Estimated Maintenance Calories</p>
          <h3 className="secondary-value" id="bmr-maintenance-result">
            {maintenanceKcal !== null ? maintenanceKcal : '--'} <span>kcal/day</span>
          </h3>
        </div>

        <hr className="section-divider" />

        <div className="input-group">
          <label htmlFor="bmr-goal">Weight Goal</label>
          <select
            id="bmr-goal"
            className="input-field"
            value={goal}
            onChange={(e) => updateBmrFormField('goal', e.target.value)}
          >
            {WEIGHT_GOALS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="bmr-target-weight">Target Weight (kg)</label>
          <input
            type="number"
            id="bmr-target-weight"
            className="input-field"
            placeholder="e.g., 60"
            value={targetWeight}
            onChange={(e) => updateBmrFormField('targetWeight', e.target.value)}
          />
        </div>

        <p
          id="bmr-goal-error"
          style={{
            color: goalMessageColor,
            display: goalMessageText ? 'block' : 'none',
            marginBottom: '16px',
            fontWeight: 500,
          }}
        >
          {goalMessageText}
        </p>

        <button type="button" className="primary-btn" onClick={handleCalculateGoal}>
          Calculate Goal
        </button>

        <div
          className="result-card"
          id="goal-result-card"
          style={{ display: goalResult ? 'block' : 'none' }}
        >
          <p className="result-label" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
            Goal Assessment
          </p>
          <p id="goal-assessment-text" style={{ marginBottom: '16px' }}>
            {goalResult ? goalResult.assessmentText : '--'}
          </p>

          <p className="result-label" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
            Suggested Daily Calories
          </p>
          <h3 className="secondary-value" id="goal-calories-text" style={{ marginBottom: '16px' }}>
            {goalResult ? goalResult.caloriesText : '--'}
          </h3>

          <p className="result-label" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
            Estimated Progress
          </p>
          <p id="goal-progress-text" style={{ marginBottom: '16px' }}>
            {goalResult ? goalResult.progressText : '--'}
          </p>

          <p className="educational-note">
            Note: These are estimates for educational purposes only. Actual calorie needs and
            weight changes vary between individuals.
          </p>
        </div>
      </main>
    </div>
  );
}
