import { useMemo } from 'react';
import { buildWeightChartModel } from '../utils/weightHistory.js';

export default function WeightProgressChart({ records }) {
  const model = useMemo(() => buildWeightChartModel(records), [records]);

  return (
    <div id="weight-chart-container" style={{ marginTop: 'var(--spacing-md)' }}>
      {!model.unlocked ? (
        <div id="weight-chart-notice" className="chart-placeholder">
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📈</div>
          <p style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>
            Weight Progress Graph
          </p>
          <span
            id="weight-chart-notice-text"
            className="coming-soon-text"
            style={{
              fontStyle: 'normal',
              color: 'var(--text-muted)',
              textAlign: 'center',
              padding: '0 16px',
            }}
          >
            Log at least 5 weight entries to unlock your progress graph (Current: {model.validCount}{' '}
            / 5).
          </span>
        </div>
      ) : (
        <div
          id="weight-chart-wrapper"
          style={{
            background: 'rgba(255, 255, 255, 0.7)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 12px 8px 12px',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px',
              padding: '0 8px',
            }}
          >
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
              Weight Trend Over Time
            </span>
            <span
              id="weight-chart-range"
              style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}
            >
              {model.rangeText}
            </span>
          </div>

          <div id="weight-svg-container" style={{ width: '100%', overflow: 'hidden' }}>
            <svg
              viewBox={`0 0 ${model.svgWidth} ${model.svgHeight}`}
              width="100%"
              height="auto"
              style={{
                display: 'block',
                overflow: 'visible',
                fontFamily: "'Inter', -apple-system, sans-serif",
              }}
            >
              <defs>
                <linearGradient id="weightGradArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#79B5A7" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#79B5A7" stopOpacity="0.03" />
                </linearGradient>
              </defs>

              {model.gridLines.map((line) => (
                <g key={line.fraction}>
                  <line
                    x1={model.padLeft}
                    y1={line.yPos}
                    x2={model.svgWidth - model.padRight}
                    y2={line.yPos}
                    stroke="#DCE8E4"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={model.padLeft - 8}
                    y={line.yPos + 4}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="600"
                    fill="#738581"
                  >
                    {line.label}
                  </text>
                </g>
              ))}

              <line
                x1={model.padLeft}
                y1={model.padTop + model.plotHeight}
                x2={model.svgWidth - model.padRight}
                y2={model.padTop + model.plotHeight}
                stroke="#DCE8E4"
                strokeWidth="1.5"
              />

              <path d={model.areaPathD} fill="url(#weightGradArea)" />

              <path
                d={model.linePathD}
                fill="none"
                stroke="#164E56"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {model.points.map((p) => (
                <g key={p.id} className="chart-point-group">
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="4.5"
                    fill="#FFFFFF"
                    stroke="#164E56"
                    strokeWidth="2.5"
                    style={{ transition: 'r 0.2s' }}
                  >
                    <title>{`${p.dateFull}: ${p.weight.toFixed(1)} kg`}</title>
                  </circle>
                  <text
                    x={p.x}
                    y={p.y - 9}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#243635"
                  >
                    {p.weight.toFixed(1)}
                  </text>
                </g>
              ))}

              {model.points
                .filter((p) => p.showDateLabel)
                .map((p) => (
                  <text
                    key={`label-${p.id}`}
                    x={p.x}
                    y={model.padTop + model.plotHeight + 20}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#738581"
                  >
                    {p.dateShort}
                  </text>
                ))}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
