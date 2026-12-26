import { isValidWeightRecord } from './storage.js';

/**
 * Pure ascending weight record sort shared by AppDataContext dashboard calculations.
 */
export function sortWeightsAscending(records) {
  const valid = Array.isArray(records) ? records.filter(isValidWeightRecord) : [];
  return [...valid].sort((a, b) => {
    const dateDiff = new Date(a.recorded_at) - new Date(b.recorded_at);
    if (dateDiff !== 0) return dateDiff;
    return String(a.created_at || a.id || '').localeCompare(String(b.created_at || b.id || ''));
  });
}
