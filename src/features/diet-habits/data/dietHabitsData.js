import { foodDatabase } from '../../../core/data/foodDatabase.js';

/**
 * Food IDs and filtering helpers migrated verbatim from js/dietHabits.js.
 */

export const LOSE_WEIGHT_FOOD_IDS = [
  // Staple Meals
  'f2', 'f3', // Brown Rice, Whole Wheat Roti
  // Vegetables & Salads
  'f12', 'f16', 'f17', 'f13', 'f21', 'f22', 'f24', 'f25', 'f26', 'f27', 'f23', 'f74', 'f28', 'f29', 'f30',
  'f11', 'f86', 'f87', 'f14', 'f88', 'f18', 'f19', 'f20', // Additional vegetables/meals
  // Lentils & Proteins (Fish, Chicken, Eggs)
  'f6', 'f7', 'f9', 'f38', 'f39', 'f83', 'f85', 'f82', 'f41', 'f42', 'f84', 'f56', 'f43', 'f45', 'f69',
  // Dairy
  'f46', // Plain Yogurt
];

export const GAIN_WEIGHT_FOOD_IDS = [
  // Staple Meals & Rich Carbs
  'f1', 'f3', 'f54', 'f55', 'f52', 'f53', 'f51', 'f80', 'f81', 'f10', 'f73', 'f101', 'f102', 'f103', 'f104', // Added potatoes, noodles, pasta
  // Meats & Rich Proteins
  'f44', 'f58', 'f59', 'f64', 'f65', 'f66', 'f61', 'f62', 'f37', 'f43', 'f89', 'f40', // Added chicken curry, fried fish, tilapia
  // Lentils & Eggs
  'f8', 'f67', 'f68',
  // Dairy
  'f47', 'f71',
];

export const DIET_HABIT_OPTIONS = [
  {
    id: 'lose-weight',
    title: 'Food You Should Eat \u{1F957}',
    desc: 'To Lose Weight. (Options suitable for a calorie-controlled diet)',
  },
  {
    id: 'gain-weight',
    title: 'Food You Should Eat \u{1F4AA}',
    desc: 'To Gain Weight. (Options suitable for a higher-calorie diet)',
  },
];

export const DIET_HABIT_TITLES = {
  'lose-weight': 'Options for Calorie-Controlled Diets',
  'gain-weight': 'Options for Higher-Calorie Diets',
};

export function getDietHabitFoods(categoryType, searchQuery = '') {
  if (!categoryType) return [];

  const targetIds =
    categoryType === 'lose-weight' ? LOSE_WEIGHT_FOOD_IDS : GAIN_WEIGHT_FOOD_IDS;

  let filteredFoods = foodDatabase.filter((food) => targetIds.includes(food.id));

  if (searchQuery) {
    const query = String(searchQuery).toLowerCase().trim();
    if (query) {
      filteredFoods = filteredFoods.filter(
        (f) =>
          f.name.toLowerCase().includes(query) ||
          f.category.toLowerCase().includes(query)
      );
    }
  }

  return [...filteredFoods].sort((a, b) => a.name.localeCompare(b.name));
}
