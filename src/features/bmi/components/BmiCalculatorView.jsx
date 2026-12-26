import { useEffect, useRef, useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import { calculateBmi } from '../utils/bmi.js';

export default function BmiCalculatorView({ onNavigate }) {
  const { profile } = useAppData();

  const [height, setHeight] = useState(() =>
    profile?.height !== null && profile?.height !== undefined && profile?.height !== ''
      ? String(profile.height)
      : ''
  );
  const [weight, setWeight] = useState(() =>
    profile?.weight !== null && profile?.weight !== undefined && profile?.weight !== ''
      ? String(profile.weight)
      : ''
  );
  const [error, setError] = useState('');
  const [resultValue, setResultValue] = useState('--');
  const [resultCategory, setResultCategory] = useState('--');

  const hasEditedHeightRef = useRef(false);
  const hasEditedWeightRef = useRef(false);

  // Sync with profile height/weight if loaded after mount and user has not edited inputs
  useEffect(() => {
    if (
      !hasEditedHeightRef.current &&
      profile?.height !== null &&
      profile?.height !== undefined &&
      profile?.height !== ''
    ) {
      setHeight(String(profile.height));
    }
    if (
      !hasEditedWeightRef.current &&
      profile?.weight !== null &&
      profile?.weight !== undefined &&
      profile?.weight !== ''
    ) {
      setWeight(String(profile.weight));
    }
  }, [profile]);

  function handleHeightChange(event) {
    hasEditedHeightRef.current = true;
    setHeight(event.target.value);
  }

  function handleWeightChange(event) {
    hasEditedWeightRef.current = true;
    setWeight(event.target.value);
  }

  function handleCalculate() {
    setError('');
    const result = calculateBmi(height, weight);

    if (!result.ok) {
      setError(result.error);
      setResultValue('--');
      setResultCategory('--');
      return;
    }

    setResultValue(result.bmiRounded);
    setResultCategory(result.category);
  }

  function handleInputKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleCalculate();
    }
  }

  return (
    <div id="bmi-calculator" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={() => onNavigate('home-screen')}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">BMI Calculator</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div className="input-group">
          <label htmlFor="bmi-height">Height (cm)</label>
          <input
            type="number"
            id="bmi-height"
            className="input-field"
            placeholder="e.g., 170"
            value={height}
            onChange={handleHeightChange}
            onKeyDown={handleInputKeyDown}
          />
        </div>

        <div className="input-group">
          <label htmlFor="bmi-weight">Weight (kg)</label>
          <input
            type="number"
            id="bmi-weight"
            className="input-field"
            placeholder="e.g., 65"
            value={weight}
            onChange={handleWeightChange}
            onKeyDown={handleInputKeyDown}
          />
        </div>

        <p
          id="bmi-error"
          style={{
            color: 'var(--error, #C45F59)',
            display: error ? 'block' : 'none',
            marginBottom: '16px',
            fontWeight: 500,
          }}
        >
          {error}
        </p>

        <button type="button" className="primary-btn" onClick={handleCalculate}>
          Calculate BMI
        </button>

        <div className="result-card">
          <p className="result-label">Your BMI</p>
          <h2 className="result-value" id="bmi-result-value">
            {resultValue}
          </h2>
          <p className="result-category">
            Category: <span id="bmi-result-category">{resultCategory}</span>
          </p>
        </div>
      </main>
    </div>
  );
}
