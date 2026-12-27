import { isValidWeightRecord } from '../../../core/utils/storage.js';

/**
 * Pure validation, sorting, formatting, statistics, and SVG geometry helpers
 * migrated from js/history.js.
 */

export function validateWeightInput(rawWeight, dateStr) {
  const parsedWeight = parseFloat(rawWeight);
  if (!parsedWeight || isNaN(parsedWeight)) {
    return { ok: false, error: 'Please enter a valid weight.' };
  }
  if (parsedWeight <= 0) {
    return { ok: false, error: 'Weight must be greater than 0.' };
  }
  if (parsedWeight > 500) {
    return { ok: false, error: 'Please enter a realistic weight (max 500 kg).' };
  }
  if (!dateStr || String(dateStr).trim().length === 0) {
    return { ok: false, error: 'Please select a date.' };
  }

  return {
    ok: true,
    weight: parsedWeight,
    recordedAt: String(dateStr).trim(),
  };
}

export function sortWeightsAscending(records) {
  const valid = Array.isArray(records) ? records.filter(isValidWeightRecord) : [];
  return [...valid].sort((a, b) => {
    const dateDiff = new Date(a.recorded_at) - new Date(b.recorded_at);
    if (dateDiff !== 0) return dateDiff;
    return String(a.created_at || a.id || '').localeCompare(String(b.created_at || b.id || ''));
  });
}

export function sortWeightsDescending(records) {
  const valid = Array.isArray(records) ? records.filter(isValidWeightRecord) : [];
  return [...valid].sort((a, b) => {
    const dateDiff = new Date(b.recorded_at) - new Date(a.recorded_at);
    if (dateDiff !== 0) return dateDiff;
    return String(b.created_at || b.id || '').localeCompare(String(a.created_at || a.id || ''));
  });
}

/**
 * Formats YYYY-MM-DD as DD/MM/YYYY without timezone conversion shifts.
 */
export function formatWeightDateFull(dateStr) {
  const raw = String(dateStr || '');
  const parts = raw.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : raw;
}

/**
 * Formats YYYY-MM-DD as DD/MM without timezone conversion shifts.
 */
export function formatWeightDateShort(dateStr) {
  const raw = String(dateStr || '');
  const parts = raw.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}` : raw;
}

export function computeWeightSummary(records) {
  const sortedAsc = sortWeightsAscending(records);
  if (sortedAsc.length === 0) {
    return {
      hasRecords: false,
      starting: null,
      current: null,
      change: null,
      startingText: '-- kg',
      currentText: '-- kg',
      changeText: '-- kg',
    };
  }

  const starting = Number(sortedAsc[0].weight);
  const current = Number(sortedAsc[sortedAsc.length - 1].weight);
  const change = current - starting;
  const changeAbsText = `${Math.abs(change).toFixed(1)} kg`;

  let changeText = '0 kg';
  if (change > 0) {
    changeText = `+${changeAbsText}`;
  } else if (change < 0) {
    changeText = `-${changeAbsText}`;
  }

  return {
    hasRecords: true,
    starting,
    current,
    change,
    startingText: `${starting.toFixed(1)} kg`,
    currentText: `${current.toFixed(1)} kg`,
    changeText,
  };
}

export function buildWeightChartModel(records) {
  const sorted = sortWeightsAscending(records);
  if (sorted.length < 5) {
    return {
      unlocked: false,
      validCount: sorted.length,
    };
  }

  const svgWidth = 600;
  const svgHeight = 250;
  const padLeft = 55;
  const padRight = 30;
  const padTop = 30;
  const padBottom = 45;

  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  const weights = sorted.map((r) => Number(r.weight));
  const rawMin = Math.min(...weights);
  const rawMax = Math.max(...weights);
  const weightDiff = rawMax - rawMin;
  const padding = weightDiff === 0 ? 2 : Math.max(weightDiff * 0.15, 1);

  const yMin = Math.max(0, parseFloat((rawMin - padding).toFixed(1)));
  const yMax = parseFloat((rawMax + padding).toFixed(1));
  const yRange = yMax - yMin;

  const getX = (index) => padLeft + (index / (sorted.length - 1)) * plotWidth;
  const getY = (val) => padTop + (1 - (val - yMin) / yRange) * plotHeight;

  const totalPoints = sorted.length;
  const points = sorted.map((record, index) => {
    const showDateLabel =
      totalPoints <= 7 ||
      index === 0 ||
      index === totalPoints - 1 ||
      index === Math.floor(totalPoints / 2) ||
      index === Math.floor(totalPoints / 4) ||
      index === Math.floor((3 * totalPoints) / 4);

    return {
      id: record.id,
      x: getX(index),
      y: getY(Number(record.weight)),
      weight: Number(record.weight),
      recordedAt: record.recorded_at,
      dateFull: formatWeightDateFull(record.recorded_at),
      dateShort: formatWeightDateShort(record.recorded_at),
      showDateLabel,
    };
  });

  const linePathD = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');
  const areaPathD = `${linePathD} L ${points[points.length - 1].x} ${padTop + plotHeight} L ${points[0].x} ${padTop + plotHeight} Z`;

  const gridLines = [0, 0.33, 0.66, 1].map((fraction) => {
    const val = yMin + fraction * yRange;
    return {
      fraction,
      label: val.toFixed(1),
      yPos: getY(val),
    };
  });

  const firstDisplay = formatWeightDateShort(sorted[0].recorded_at);
  const lastDisplay = formatWeightDateShort(sorted[sorted.length - 1].recorded_at);

  return {
    unlocked: true,
    validCount: sorted.length,
    rangeText: `${firstDisplay} - ${lastDisplay} (${sorted.length} entries)`,
    svgWidth,
    svgHeight,
    padLeft,
    padRight,
    padTop,
    padBottom,
    plotWidth,
    plotHeight,
    yMin,
    yMax,
    gridLines,
    points,
    linePathD,
    areaPathD,
  };
}
