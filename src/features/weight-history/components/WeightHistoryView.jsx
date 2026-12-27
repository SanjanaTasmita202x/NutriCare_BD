import { useMemo, useRef, useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';
import { getTodayDateString } from '../../../core/utils/storage.js';
import {
  computeWeightSummary,
  formatWeightDateFull,
  sortWeightsDescending,
  validateWeightInput,
} from '../utils/weightHistory.js';
import WeightProgressChart from './WeightProgressChart.jsx';

export default function WeightHistoryView({ onNavigate }) {
  const {
    weightHistory,
    weightLoading,
    weightSaving,
    weightError,
    saveWeightEntry,
    deleteWeightEntry,
  } = useAppData();

  const [dateValue, setDateValue] = useState(() => getTodayDateString());
  const [weightValue, setWeightValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [localError, setLocalError] = useState('');

  const isSubmittingRef = useRef(false);
  const dateInputRef = useRef(null);

  const summary = useMemo(() => computeWeightSummary(weightHistory), [weightHistory]);
  const sortedDescending = useMemo(() => sortWeightsDescending(weightHistory), [weightHistory]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (weightSaving || isSubmittingRef.current) return;

    setLocalError('');
    const validation = validateWeightInput(weightValue, dateValue);
    if (!validation.ok) {
      setLocalError(validation.error);
      return;
    }

    isSubmittingRef.current = true;
    try {
      const res = await saveWeightEntry({
        id: editingId,
        weight: validation.weight,
        recordedAt: validation.recordedAt,
      });

      if (res && res.success) {
        setEditingId(null);
        setWeightValue('');
        setDateValue(getTodayDateString());
        setLocalError('');
      } else if (res?.error) {
        setLocalError(res.error);
      }
    } finally {
      isSubmittingRef.current = false;
    }
  }

  function handleEdit(record) {
    setDateValue(record.recorded_at);
    setWeightValue(String(record.weight));
    setEditingId(record.id);
    setLocalError('');

    if (dateInputRef.current && typeof dateInputRef.current.scrollIntoView === 'function') {
      dateInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  async function handleDelete(id) {
    if (deletingId || weightSaving) return;
    if (
      typeof window !== 'undefined' &&
      !window.confirm('Are you sure you want to delete this weight record?')
    ) {
      return;
    }

    setLocalError('');
    setDeletingId(id);
    try {
      const res = await deleteWeightEntry(id);
      if (res && res.success) {
        if (editingId === id) {
          setEditingId(null);
          setWeightValue('');
          setDateValue(getTodayDateString());
        }
      } else if (res?.error) {
        setLocalError(res.error);
      }
    } finally {
      setDeletingId(null);
    }
  }

  const displayedError = localError || weightError || '';
  const submitLabel = weightSaving
    ? editingId
      ? 'Updating...'
      : 'Saving...'
    : editingId
    ? 'Update Weight'
    : 'Save';

  return (
    <div id="history-progress" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={() => onNavigate('home-screen')}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">History &amp; Weight Progress</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        {weightLoading && (
          <p
            style={{
              textAlign: 'center',
              color: 'var(--secondary-text, #738581)',
              marginBottom: '12px',
              fontSize: '0.9rem',
            }}
          >
            Loading weight records...
          </p>
        )}

        <div className="section-card">
          <h3 className="section-title">Weight Progress</h3>
          <div className="weight-stats">
            <div className="stat-box">
              <span className="stat-label">Starting</span>
              <span className="stat-value" id="stat-starting">
                {summary.startingText}
              </span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Current</span>
              <span className="stat-value" id="stat-current">
                {summary.currentText}
              </span>
            </div>
            <div className="stat-box diff">
              <span className="stat-label">Change</span>
              <span
                className="stat-value"
                id="stat-change"
                style={{
                  color: summary.hasRecords
                    ? 'var(--primary-text, #243635)'
                    : 'var(--text-muted)',
                }}
              >
                {summary.changeText}
              </span>
            </div>
          </div>

          <WeightProgressChart records={weightHistory} />
        </div>

        <div className="section-card">
          <h3 className="section-title" style={{ marginBottom: 'var(--spacing-md)' }}>
            Record Weight
          </h3>
          <form className="input-row" style={{ alignItems: 'flex-end' }} onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label htmlFor="weight-date">Date</label>
              <input
                ref={dateInputRef}
                type="date"
                id="weight-date"
                className="input-field"
                value={dateValue}
                onChange={(e) => {
                  setDateValue(e.target.value);
                  if (localError) setLocalError('');
                }}
                required
              />
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label htmlFor="weight-input">Weight (kg)</label>
              <input
                type="number"
                id="weight-input"
                className="input-field"
                placeholder="e.g., 72.5"
                step="0.1"
                value={weightValue}
                onChange={(e) => {
                  setWeightValue(e.target.value);
                  if (localError) setLocalError('');
                }}
                required
              />
            </div>
            <button
              type="submit"
              id="weight-submit-btn"
              className="primary-btn"
              disabled={weightSaving}
              style={{ marginTop: 0, width: 'auto', padding: '12px 20px' }}
            >
              {submitLabel}
            </button>
          </form>
          <p
            id="weight-error"
            style={{
              color: 'var(--error, #C45F59)',
              display: displayedError ? 'block' : 'none',
              marginTop: '12px',
              fontWeight: 500,
              fontSize: '0.9rem',
            }}
          >
            {displayedError}
          </p>
        </div>

        <div className="section-card">
          <h3 className="section-title">Weight Log</h3>

          {sortedDescending.length === 0 ? (
            <div className="empty-state" id="weight-empty-state">
              <div className="empty-icon">⚖️</div>
              <p style={{ fontWeight: 500, color: 'var(--text-main)' }}>No weight records yet.</p>
              <p className="coming-soon-text" style={{ marginTop: '4px' }}>
                Record your first weight above to start tracking!
              </p>
            </div>
          ) : (
            <div
              className="history-list"
              id="weight-history-list"
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {sortedDescending.map((record) => (
                <div
                  key={record.id}
                  className="history-item"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '12px',
                    backgroundColor: 'var(--card-surface, #FFFFFF)',
                    borderRadius: 'var(--radius-md, 8px)',
                    boxShadow: '0 1px 3px rgba(22, 78, 86, 0.05)',
                    border: '1px solid var(--border, #DCE8E4)',
                  }}
                >
                  <span style={{ fontWeight: 500 }}>
                    {formatWeightDateFull(record.recorded_at)}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontWeight: 'bold', color: 'var(--primary-text, #243635)' }}>
                      {Number(record.weight).toFixed(1)} kg
                    </span>
                    <button
                      type="button"
                      title="Edit record"
                      disabled={weightSaving || deletingId === record.id}
                      onClick={() => handleEdit(record)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        color: 'var(--secondary, #287D78)',
                        fontWeight: 700,
                        textDecoration: 'underline',
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      title="Delete record"
                      disabled={deletingId === record.id || weightSaving}
                      onClick={() => handleDelete(record.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                        opacity: deletingId === record.id ? 0.4 : 0.7,
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
