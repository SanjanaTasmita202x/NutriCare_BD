import {
  foodDatabase,
  normalizeBengali,
  searchFoodItems,
} from '../../../core/data/foodDatabase.js';

export const MEAL_CATEGORIES = [
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'dinner', label: 'Dinner' },
  { key: 'snacks', label: 'Snacks' },
];

export const MEAL_TITLE_MAP = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snacks: 'Snacks',
};

/**
 * Calculates calories from per-100g density and gram amount using the original rounding rule.
 */
export function calculateFoodCalories(caloriesPer100g, grams) {
  return Math.round((Number(caloriesPer100g) * Number(grams)) / 100);
}

/**
 * Computes meal-wise calorie totals and the combined daily total.
 */
export function calculateFoodLogTotals(dailyFoodLog) {
  const mealTotals = {
    breakfast: 0,
    lunch: 0,
    dinner: 0,
    snacks: 0,
  };
  let dailyTotal = 0;

  MEAL_CATEGORIES.forEach(({ key }) => {
    const entries = Array.isArray(dailyFoodLog?.[key]) ? dailyFoodLog[key] : [];
    const total = entries.reduce((sum, entry) => sum + (Number(entry.calories) || 0), 0);
    mealTotals[key] = total;
    dailyTotal += total;
  });

  return { mealTotals, dailyTotal };
}

/**
 * Searches foodDatabase with English + Bengali normalization and transliteration aliases.
 * Prioritizes direct normalized food-name matches first, returning at most 10 suggestions.
 */
export function searchFoodLogSuggestions(rawQuery) {
  const normQuery = normalizeBengali(rawQuery);
  if (!normQuery) return [];

  const allMatches = searchFoodItems(rawQuery);
  if (allMatches.length <= 1) return allMatches;

  const directNameMatches = [];
  const otherMatches = [];

  allMatches.forEach((food) => {
    if (normalizeBengali(food.name).includes(normQuery)) {
      directNameMatches.push(food);
    } else {
      otherMatches.push(food);
    }
  });

  return [...directNameMatches, ...otherMatches].slice(0, 10);
}

/**
 * Validates Add Food modal inputs before submitting.
 */
export function validateFoodLogInput({ selectedFoodId, gramsValue }) {
  if (!selectedFoodId) {
    return {
      ok: false,
      error: 'Please select a food from the suggestions list.',
    };
  }

  const trimmedGrams = String(gramsValue ?? '').trim();
  const parsedGrams = parseFloat(trimmedGrams);
  if (!trimmedGrams || isNaN(parsedGrams) || parsedGrams <= 0) {
    return {
      ok: false,
      error: 'Please enter a valid amount in grams (must be greater than 0).',
    };
  }

  const food = foodDatabase.find((f) => f.id === selectedFoodId);
  if (!food) {
    return {
      ok: false,
      error: 'Selected food was not found in the database.',
    };
  }

  return {
    ok: true,
    food,
    grams: parsedGrams,
  };
}

/**
 * Formats a YYYY-MM-DD history key or 'undated_legacy' into its display heading.
 */
export function formatHistoryDateHeading(dateKey) {
  if (dateKey === 'undated_legacy') {
    return 'Previous Logged Foods (Undated)';
  }
  const parts = String(dateKey).split('-');
  if (parts.length === 3) {
    const dateObj = new Date(
      parseInt(parts[0], 10),
      parseInt(parts[1], 10) - 1,
      parseInt(parts[2], 10)
    );
    if (!isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    }
  }
  return String(dateKey);
}

/**
 * Filters non-empty archived days (excluding currentLoggingDate), sorts newest first
 * with 'undated_legacy' last, and computes meal and day totals.
 */
export function buildSortedFoodHistoryDays(foodHistoryLogs, currentLoggingDate) {
  const source = foodHistoryLogs && typeof foodHistoryLogs === 'object' ? foodHistoryLogs : {};

  const historyKeys = Object.keys(source).filter((key) => {
    const log = source[key];
    if (!log || key === currentLoggingDate) return false;
    return MEAL_CATEGORIES.some(
      ({ key: meal }) => Array.isArray(log[meal]) && log[meal].length > 0
    );
  });

  const sortedKeys = historyKeys.sort((a, b) => {
    if (a === 'undated_legacy') return 1;
    if (b === 'undated_legacy') return -1;
    return new Date(b) - new Date(a);
  });

  return sortedKeys.map((dateKey) => {
    const log = source[dateKey];
    let dayTotal = 0;
    const meals = [];

    MEAL_CATEGORIES.forEach(({ key, label }) => {
      const entries = Array.isArray(log[key]) ? log[key] : [];
      if (entries.length > 0) {
        const mealTotal = entries.reduce((sum, e) => sum + (Number(e.calories) || 0), 0);
        dayTotal += mealTotal;
        meals.push({
          key,
          label,
          mealTotal,
          entries,
        });
      }
    });

    return {
      dateKey,
      heading: formatHistoryDateHeading(dateKey),
      dayTotal,
      meals,
    };
  });
}
