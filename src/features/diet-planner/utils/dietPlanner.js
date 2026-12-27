import {
  foodDatabase,
  normalizeBengali,
  searchFoodItems,
} from '../../../core/data/foodDatabase.js';

export const MAIN_MEAL_ORDER = ['Breakfast', 'Lunch', 'Dinner'];
export const DIET_MEAL_ORDER = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

const MAIN_MEAL_SHARES = {
  Breakfast: 0.27,
  Lunch: 0.4,
  Dinner: 0.33,
};

// Explicit verified food ID groups from foodDatabase.js (no invented macros)
const PURE_RICE_MAIN_IDS = new Set([
  'f1', 'f2', 'f53', 'f52', 'f162', 'f191', 'f194', 'f201', 'f228', 'f269', 'f287', 'f351', 'f352', 'f353',
]);
const COMBO_RICE_MAIN_IDS = new Set([
  'f51', 'f80', 'f81', 'f159', 'f160', 'f202', 'f243', 'f244', 'f257', 'f303', 'f304',
]);
const DRY_RICE_SNACK_IDS = new Set(['f4', 'f5']);
const STARCHY_VEG_IDS = new Set(['f10', 'f73', 'f11', 'f185', 'f328']);
const SALAD_VEG_IDS = new Set(['f28', 'f29', 'f30', 'f267', 'f285', 'f300']);
const PROTEIN_VEG_IDS = new Set(['f86', 'f181', 'f215', 'f254']);
const PROTEIN_DAIRY_IDS = new Set(['f47', 'f70', 'f72', 'f46', 'f358', 'f359', 'f180', 'f230']);
const MILK_DRINK_DAIRY_IDS = new Set(['f47', 'f70', 'f72']);
const YOGURT_PROTEIN_IDS = new Set(['f46', 'f358', 'f359']);
const DESSERT_DAIRY_IDS = new Set([
  'f71', 'f174', 'f198', 'f199', 'f236', 'f307', 'f318', 'f331', 'f338', 'f339',
]);
const FRUIT_DRINK_IDS = new Set(['f49', 'f50']);
const NUT_AND_SEED_SNACK_IDS = new Set(['f48', 'f363']);
const NOODLE_PASTA_IDS = new Set(['f100', 'f101', 'f102', 'f103', 'f104']);
const PROTEIN_SNACK_MEAL_IDS = new Set(['f104', 'f107', 'f109', 'f111', 'f219', 'f256', 'f363']);
const DISCRETE_EGG_IDS = new Set(['f45', 'f67', 'f68', 'f69', 'f164']);
const STANDALONE_MEAL_IDS = new Set(['f108', 'f109', 'f110', 'f111', 'f321', 'f322']);
const FRIED_POTATO_SIDE_IDS = new Set(['f105', 'f106']);

/**
 * Unrounded calorie helper matching js/dietPlanner.js calculateFoodCalories().
 */
export function calculateDietFoodCalories(caloriesPer100g, grams) {
  return (Number(caloriesPer100g) * Number(grams)) / 100;
}

export function calculateTotalAvailableCalories(availableFoods) {
  if (!Array.isArray(availableFoods)) return 0;
  let totalKcal = 0;
  availableFoods.forEach((item) => {
    const food = foodDatabase.find((f) => f.id === item.foodId);
    if (food) {
      totalKcal += calculateDietFoodCalories(food.caloriesPer100g, item.availableGrams);
    }
  });
  return totalKcal;
}

/**
 * Top-10 search for Pantry food selector preserving English and Bengali compatibility.
 */
export function searchPantrySuggestions(rawQuery) {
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

export function mergePantryFoodList(existingList, { foodId, grams }) {
  const list = Array.isArray(existingList) ? existingList.map((x) => ({ ...x })) : [];
  const existingIndex = list.findIndex((f) => f.foodId === foodId);
  if (existingIndex !== -1) {
    list[existingIndex].availableGrams += grams;
  } else {
    list.push({ foodId, availableGrams: grams });
  }
  return list;
}

export function editPantryFoodList(existingList, { foodId, grams }) {
  const list = Array.isArray(existingList) ? existingList.map((x) => ({ ...x })) : [];
  const existingIndex = list.findIndex((f) => f.foodId === foodId);
  if (existingIndex !== -1) {
    list[existingIndex].availableGrams = grams;
  }
  return list;
}

export function removePantryFoodList(existingList, foodId) {
  return (Array.isArray(existingList) ? existingList : []).filter((f) => f.foodId !== foodId);
}

/**
 * Deduplicates pantry inputs while keeping positive availableGrams.
 */
function normalizePantryList(availableFoods) {
  const map = new Map();
  (Array.isArray(availableFoods) ? availableFoods : []).forEach((item) => {
    if (!item || !item.foodId) return;
    const grams = Number(item.availableGrams);
    if (!Number.isFinite(grams) || grams <= 0) return;
    const food = foodDatabase.find((f) => f.id === item.foodId);
    if (!food) return;
    const prev = map.get(food.id);
    if (prev) {
      prev.availableGrams += grams;
    } else {
      map.set(food.id, { foodId: food.id, availableGrams: grams, food });
    }
  });
  return Array.from(map.values());
}

/**
 * Classifies a verified foodDatabase item into meal-planning nutritional roles
 * using only verified IDs, categories, and existing macro properties.
 */
export function classifyDietFood(food) {
  const id = food.id;
  const cat = food.category;
  const kcalPer100 = Number(food.caloriesPer100g) || 0;
  const hasExplicitProteinField = typeof food.protein === 'number' && food.protein >= 6;

  const isRiceMain = PURE_RICE_MAIN_IDS.has(id) || COMBO_RICE_MAIN_IDS.has(id);
  const isComboRice = COMBO_RICE_MAIN_IDS.has(id);
  const isDryRiceSnack = DRY_RICE_SNACK_IDS.has(id);
  const isBreadMain = cat === 'Bread';
  const isNoodleCarb = NOODLE_PASTA_IDS.has(id);
  const isStarchyVeg = STARCHY_VEG_IDS.has(id);
  const isSaladVeg = SALAD_VEG_IDS.has(id);

  const isAnimalProtein =
    cat === 'Fish' || cat === 'Meat' || cat === 'Egg' || isComboRice || id === 'f86';
  const isLentilProtein = cat === 'Lentils';
  const isProteinDairy = PROTEIN_DAIRY_IDS.has(id);
  const isProtein =
    isAnimalProtein ||
    isLentilProtein ||
    isProteinDairy ||
    PROTEIN_VEG_IDS.has(id) ||
    PROTEIN_SNACK_MEAL_IDS.has(id) ||
    hasExplicitProteinField;

  const isVeg = cat === 'Veg';
  const isWholeFruit = cat === 'Fruit' && !FRUIT_DRINK_IDS.has(id);
  const isDessertDairy = DESSERT_DAIRY_IDS.has(id);
  const isNutSnack = NUT_AND_SEED_SNACK_IDS.has(id);
  const isDrink = cat === 'Drinks' || FRUIT_DRINK_IDS.has(id);

  const isSnackEligible =
    isNutSnack ||
    isDryRiceSnack ||
    isWholeFruit ||
    YOGURT_PROTEIN_IDS.has(id) ||
    isDessertDairy ||
    (cat === 'Snacks' && !isNoodleCarb) ||
    (isDrink && kcalPer100 > 0);

  let minPortion = 40;
  let idealPortion = 100;
  let maxMealPortion = 180;
  let discreteUnit = 0;

  if (isRiceMain) {
    minPortion = 60;
    idealPortion = 180;
    maxMealPortion = 280;
  } else if (isBreadMain) {
    minPortion = 30;
    idealPortion = 75;
    maxMealPortion = 135;
  } else if (isNoodleCarb) {
    minPortion = 60;
    idealPortion = 150;
    maxMealPortion = 240;
  } else if (DISCRETE_EGG_IDS.has(id)) {
    minPortion = 50;
    idealPortion = 55;
    maxMealPortion = 110;
    discreteUnit = 50;
  } else if (cat === 'Egg') {
    minPortion = 50;
    idealPortion = 100;
    maxMealPortion = 150;
  } else if (cat === 'Fish' || cat === 'Meat') {
    minPortion = 50;
    idealPortion = 115;
    maxMealPortion = 180;
  } else if (cat === 'Lentils') {
    minPortion = 50;
    idealPortion = 110;
    maxMealPortion = 180;
  } else if (isVeg) {
    minPortion = 40;
    idealPortion = isSaladVeg ? 75 : 100;
    maxMealPortion = 175;
  } else if (isWholeFruit) {
    minPortion = 50;
    idealPortion = 100;
    maxMealPortion = 160;
  } else if (id === 'f72') {
    minPortion = 10;
    idealPortion = 20;
    maxMealPortion = 35;
  } else if (MILK_DRINK_DAIRY_IDS.has(id)) {
    minPortion = 80;
    idealPortion = 180;
    maxMealPortion = 250;
  } else if (YOGURT_PROTEIN_IDS.has(id) || isDessertDairy) {
    minPortion = 50;
    idealPortion = 100;
    maxMealPortion = 150;
  } else if (isNutSnack) {
    minPortion = 10;
    idealPortion = 25;
    maxMealPortion = 35;
  } else if (isDryRiceSnack) {
    minPortion = 25;
    idealPortion = 40;
    maxMealPortion = 70;
  } else if (cat === 'Snacks') {
    minPortion = 25;
    idealPortion = 60;
    maxMealPortion = 120;
  } else if (isDrink) {
    minPortion = 100;
    idealPortion = 200;
    maxMealPortion = 250;
  }

  return {
    isRiceMain,
    isComboRice,
    isDryRiceSnack,
    isBreadMain,
    isNoodleCarb,
    isCarbStaple: isRiceMain || isBreadMain || isNoodleCarb,
    isStarchyVeg,
    isSaladVeg,
    isProtein,
    isAnimalProtein,
    isLentilProtein,
    isProteinDairy,
    isVeg,
    isWholeFruit,
    isDessertDairy,
    isNutSnack,
    isDrink,
    isSnackEligible,
    minPortion,
    idealPortion,
    maxMealPortion,
    discreteUnit,
  };
}

function createMealTracking() {
  return {
    Breakfast: { items: new Map(), kcal: 0, hasCarb: false, hasProtein: false, hasVeg: false, hasFruit: false },
    Lunch: { items: new Map(), kcal: 0, hasCarb: false, hasProtein: false, hasVeg: false, hasFruit: false },
    Dinner: { items: new Map(), kcal: 0, hasCarb: false, hasProtein: false, hasVeg: false, hasFruit: false },
    Snack: { items: new Map(), kcal: 0, hasCarb: false, hasProtein: false, hasVeg: false, hasFruit: false },
  };
}

/**
 * Checks meal-level food compatibility so incompatible staples, standalone
 * burgers/sandwiches, or duplicate fried potato sides are never mixed.
 */
export function canPlaceFoodInMeal(mealName, entry, tracking) {
  if (!entry || !tracking || !tracking[mealName]) return false;

  const candId = entry.foodId || entry.food?.id;
  if (!candId) return false;
  const candMeta = entry.meta || (entry.food ? classifyDietFood(entry.food) : null);
  if (!candMeta) return false;

  const isStandalone = STANDALONE_MEAL_IDS.has(candId);
  const isFriedPotatoSide = FRIED_POTATO_SIDE_IDS.has(candId);
  const isSnackProtein = candMeta.isProtein && candMeta.isSnackEligible && !candMeta.isCarbStaple;

  // Do not repeat the same standalone Burger/Sandwich or snack-protein across multiple main meals
  if (
    mealName !== 'Snack' &&
    (isStandalone || isSnackProtein) &&
    Number.isFinite(entry.remainingGrams) &&
    Number.isFinite(entry.availableGrams) &&
    entry.remainingGrams < entry.availableGrams &&
    !tracking[mealName].items.has(candId)
  ) {
    return false;
  }

  let mealHasRice = false;
  let mealHasNoodlePasta = false;
  let mealHasBread = false;
  let mealHasStandalone = false;
  let mealHasFriedPotato = false;

  for (const id of tracking[mealName].items.keys()) {
    if (id === candId) continue;
    const f = foodDatabase.find((x) => x.id === id);
    if (!f) continue;
    const m = classifyDietFood(f);
    if (m.isRiceMain) mealHasRice = true;
    if (m.isNoodleCarb) mealHasNoodlePasta = true;
    if (m.isBreadMain) mealHasBread = true;
    if (STANDALONE_MEAL_IDS.has(id)) mealHasStandalone = true;
    if (FRIED_POTATO_SIDE_IDS.has(id)) mealHasFriedPotato = true;
  }

  // Never mix Rice with Pasta/Noodles or combine two Noodle/Pasta dishes in the same meal
  if (candMeta.isRiceMain && mealHasNoodlePasta) return false;
  if (candMeta.isNoodleCarb && (mealHasRice || mealHasNoodlePasta)) return false;

  // Keep Burgers & Sandwiches as standalone items (never paired with Rice, Noodles/Pasta, Bread, or another Burger/Sandwich)
  if (isStandalone && (mealHasRice || mealHasNoodlePasta || mealHasBread || mealHasStandalone)) {
    return false;
  }
  if (mealHasStandalone && (candMeta.isRiceMain || candMeta.isNoodleCarb || candMeta.isBreadMain || isStandalone)) {
    return false;
  }

  // Never pair French Fries and Potato Wedges together in the same meal or Snack,
  // and keep fried potato sides out of Rice, Noodles/Pasta, or Bread main meals
  if (isFriedPotatoSide && (mealHasFriedPotato || mealHasRice || mealHasNoodlePasta || mealHasBread)) {
    return false;
  }

  return true;
}

function getMealRemainingBudget(mealKcal, mealBudget, totalRemainingDaily) {
  return Math.max(0, Math.min(mealBudget - mealKcal, totalRemainingDaily));
}

function canSplitFood(entry, desiredSplitCount) {
  const { meta, availableGrams } = entry;
  if (meta.discreteUnit > 0) {
    return availableGrams >= meta.discreteUnit * desiredSplitCount;
  }
  return availableGrams >= meta.minPortion * desiredSplitCount;
}

function buildMealResultOutput(tracking) {
  const meals = {
    Breakfast: [],
    Lunch: [],
    Dinner: [],
    Snack: [],
  };
  let plannedCalories = 0;

  DIET_MEAL_ORDER.forEach((mealName) => {
    tracking[mealName].items.forEach((grams, foodId) => {
      const roundedGrams = Math.round(grams);
      if (roundedGrams <= 0) return;
      const food = foodDatabase.find((f) => f.id === foodId);
      if (!food) return;
      meals[mealName].push({ foodId, allocatedGrams: roundedGrams });
      plannedCalories += calculateDietFoodCalories(food.caloriesPer100g, roundedGrams);
    });
  });

  return { meals, plannedCalories };
}

/**
 * Checks nutritional coverage honestly without inventing macro numbers.
 */
function evaluatePlanBalance(tracking, pantryEntries, plannedCalories, targetCalories) {
  const warnings = [];
  const missingRoles = [];

  const mainMealsWithProtein = MAIN_MEAL_ORDER.filter((m) => tracking[m].hasProtein).length;
  const mainMealsWithVeg = MAIN_MEAL_ORDER.filter((m) => tracking[m].hasVeg).length;
  const mainMealsWithCarb = MAIN_MEAL_ORDER.filter((m) => tracking[m].hasCarb).length;
  const mainMealsWithItems = MAIN_MEAL_ORDER.filter((m) => tracking[m].items.size > 0).length;

  const hasAnyProteinInPantry = pantryEntries.some((e) => e.meta.isProtein);
  const hasAnyVegInPantry = pantryEntries.some((e) => e.meta.isVeg);
  const hasAnyCarbInPantry = pantryEntries.some((e) => e.meta.isCarbStaple || e.meta.isStarchyVeg);

  if (!hasAnyProteinInPantry) {
    missingRoles.push('protein');
    warnings.push(
      'Protein shortage: No dedicated protein foods (fish, meat, eggs, lentils, or dairy protein) were added to your pantry.'
    );
  } else if (mainMealsWithProtein < 3) {
    missingRoles.push('protein');
    warnings.push(
      `Protein shortage: Available protein foods only covered ${mainMealsWithProtein} of 3 main meals. Consider adding eggs, fish, chicken, dal, or plain yogurt.`
    );
  }

  if (!hasAnyVegInPantry) {
    missingRoles.push('veg');
    warnings.push(
      'Vegetable / fibre shortage: No vegetables were found in your pantry. Add leafy greens, cooked vegetables, or salad for balanced main meals.'
    );
  } else if (mainMealsWithVeg < 2) {
    missingRoles.push('veg');
    warnings.push(
      'Vegetable / fibre shortage: Available vegetable quantity only covered 1 main meal. Add extra vegetables or salad items.'
    );
  }

  if (!hasAnyCarbInPantry) {
    missingRoles.push('carb');
    warnings.push(
      'Staple shortage: No rice, roti, bread, or staple carbohydrate source was found in your pantry.'
    );
  } else if (mainMealsWithCarb < 3 && pantryEntries.length > 0) {
    missingRoles.push('carb');
    warnings.push(
      `Staple shortage: Available staple quantities only covered ${mainMealsWithCarb} of 3 main meals.`
    );
  }

  if (mainMealsWithItems < 3) {
    warnings.push(
      'Limited pantry quantities: Your pantry did not have enough items or practical portions to populate all three main meals.'
    );
  }

  if (plannedCalories < targetCalories - 50 && warnings.length === 0) {
    warnings.push(
      `Calorie shortfall: Available pantry items provide ${Math.round(plannedCalories)} kcal out of your ${Math.round(targetCalories)} kcal target.`
    );
  }

  return { warnings, missingRoles };
}

/**
 * Balanced 3-main-meal + optional-snacks allocator respecting pantry limits and daily target.
 */
function buildBalancedPlanInternal(availableFoods, plannerTarget) {
  const entries = normalizePantryList(availableFoods).map((item) => ({
    ...item,
    remainingGrams: item.availableGrams,
    meta: classifyDietFood(item.food),
  }));

  const tracking = createMealTracking();
  const targetKcal = Math.max(1, Math.round(Number(plannerTarget)));
  const totalAvailableKcal = entries.reduce(
    (sum, e) => sum + calculateDietFoodCalories(e.food.caloriesPer100g, e.availableGrams),
    0
  );

  // Reserve a modest optional snack allowance ONLY if dedicated snack items or spare fruit/yogurt exist
  // AND pantry has enough energy/protein/carbs that main meals won't be starved.
  const dedicatedSnacks = entries.filter(
    (e) =>
      (e.meta.isNutSnack || e.meta.isDryRiceSnack || e.meta.isDessertDairy || (e.food.category === 'Snacks' && !e.meta.isNoodleCarb)) &&
      !e.meta.isProteinDairy
  );
  const fruitItems = entries.filter((e) => e.meta.isWholeFruit);
  const proteinDairyItems = entries.filter((e) => YOGURT_PROTEIN_IDS.has(e.food.id));
  const coreMainProteins = entries.filter((e) => e.meta.isAnimalProtein || e.meta.isLentilProtein);

  const hasOptionalSnackPotential =
    dedicatedSnacks.length > 0 ||
    fruitItems.length >= 2 ||
    (fruitItems.length >= 1 && entries.some((e) => e.meta.isVeg)) ||
    (proteinDairyItems.length > 0 && coreMainProteins.length >= 2);

  let snackBudget = 0;
  if (hasOptionalSnackPotential && targetKcal >= 900 && totalAvailableKcal > targetKcal * 0.7) {
    snackBudget = Math.min(180, Math.round(targetKcal * 0.1));
  }

  const mainDailyBudget = Math.max(1, targetKcal - snackBudget);
  const mealBudgets = {
    Breakfast: Math.round(mainDailyBudget * MAIN_MEAL_SHARES.Breakfast),
    Lunch: Math.round(mainDailyBudget * MAIN_MEAL_SHARES.Lunch),
    Dinner: mainDailyBudget - Math.round(mainDailyBudget * MAIN_MEAL_SHARES.Breakfast) - Math.round(mainDailyBudget * MAIN_MEAL_SHARES.Lunch),
    Snack: snackBudget,
  };

  let remainingDailyKcal = targetKcal;

  const addAllocation = (mealName, entry, rawGrams) => {
    const clampedGrams = Math.min(entry.remainingGrams, Math.floor(rawGrams));
    if (clampedGrams <= 0) return 0;

    let finalGrams = clampedGrams;
    const kcalPer100 = entry.food.caloriesPer100g;
    if (kcalPer100 > 0) {
      const maxAllowedGrams = Math.floor((remainingDailyKcal * 100) / kcalPer100);
      finalGrams = Math.min(finalGrams, maxAllowedGrams);
      if (finalGrams <= 0) return 0;

      const existingInMeal = tracking[mealName].items.get(entry.foodId) || 0;
      if (existingInMeal === 0) {
        const minViableGrams =
          entry.meta.discreteUnit > 0 && entry.availableGrams >= entry.meta.discreteUnit
            ? entry.meta.discreteUnit
            : Math.min(entry.meta.minPortion, entry.availableGrams);

        const minViableKcal = calculateDietFoodCalories(kcalPer100, minViableGrams);
        if (minViableKcal > remainingDailyKcal || maxAllowedGrams < minViableGrams) {
          return 0;
        }
        if (mealName === 'Snack' && finalGrams < minViableGrams) {
          return 0;
        }
      }

      while (finalGrams > 0 && calculateDietFoodCalories(kcalPer100, finalGrams) > remainingDailyKcal) {
        finalGrams -= 1;
      }
      if (finalGrams <= 0) return 0;
    }

    if (finalGrams <= 0) return 0;

    const existing = tracking[mealName].items.get(entry.foodId) || 0;
    tracking[mealName].items.set(entry.foodId, existing + finalGrams);
    entry.remainingGrams -= finalGrams;

    const addedKcal = calculateDietFoodCalories(kcalPer100, finalGrams);
    tracking[mealName].kcal += addedKcal;
    remainingDailyKcal = Math.max(0, remainingDailyKcal - addedKcal);

    if (entry.meta.isCarbStaple || entry.meta.isStarchyVeg) tracking[mealName].hasCarb = true;
    if (entry.meta.isProtein) tracking[mealName].hasProtein = true;
    if (entry.meta.isVeg) tracking[mealName].hasVeg = true;
    if (entry.meta.isWholeFruit) tracking[mealName].hasFruit = true;

    return addedKcal;
  };

  const assignPortionToBudget = (mealName, entry, desiredKcalBudget, options = {}) => {
    if (!entry || entry.remainingGrams <= 0) return 0;
    const { honorDiscreteUnit = true, allowWholeSmall = true } = options;
    const kcalPer100 = entry.food.caloriesPer100g;

    let grams;
    if (kcalPer100 <= 0) {
      grams = Math.min(entry.remainingGrams, entry.meta.idealPortion);
    } else {
      const targetGrams = (desiredKcalBudget * 100) / kcalPer100;
      grams = Math.min(entry.remainingGrams, entry.meta.maxMealPortion, Math.max(entry.meta.minPortion, Math.round(targetGrams)));
    }

    if (honorDiscreteUnit && entry.meta.discreteUnit > 0 && entry.remainingGrams >= entry.meta.discreteUnit) {
      const units = Math.max(1, Math.min(2, Math.floor(grams / entry.meta.discreteUnit)));
      grams = Math.min(entry.remainingGrams, units * entry.meta.discreteUnit);
    }

    if (grams > entry.remainingGrams) {
      grams = entry.remainingGrams;
    }

    // If remaining grams after assignment would leave an unusable sliver, include it only if it fits daily budget
    const leftover = entry.remainingGrams - grams;
    if (leftover > 0 && leftover < entry.meta.minPortion * 0.6) {
      const fullKcal = calculateDietFoodCalories(kcalPer100, entry.remainingGrams);
      if (fullKcal <= remainingDailyKcal && (kcalPer100 <= 0 || fullKcal <= desiredKcalBudget + 15)) {
        grams = entry.remainingGrams;
      }
    }

    if (!allowWholeSmall && grams < entry.meta.minPortion) {
      return 0;
    }

    return addAllocation(mealName, entry, grams);
  };

  // --- STAGE 1: CARBOHYDRATES / STAPLES (Lunch prefers Rice) ---
  const riceMains = entries
    .filter((e) => e.meta.isRiceMain)
    .sort((a, b) => (a.meta.isComboRice === b.meta.isComboRice ? b.remainingGrams - a.remainingGrams : a.meta.isComboRice ? 1 : -1));
  const breadMains = entries
    .filter((e) => e.meta.isBreadMain)
    .sort((a, b) => b.remainingGrams - a.remainingGrams);
  const dryRiceCarbs = entries.filter((e) => e.meta.isDryRiceSnack);
  const noodleCarbs = entries.filter((e) => e.meta.isNoodleCarb);
  const starchyVegFallback = entries.filter((e) => e.meta.isStarchyVeg);

  const hasRiceMain = riceMains.length > 0;
  const hasBreadMain = breadMains.length > 0;

  // 1A. Lunch Carb: strongly prefer Rice if available
  const lunchRice = riceMains.find((r) => canPlaceFoodInMeal('Lunch', r, tracking));
  const lunchBread = breadMains.find((b) => canPlaceFoodInMeal('Lunch', b, tracking));
  const lunchNoodle = noodleCarbs.find((n) => canPlaceFoodInMeal('Lunch', n, tracking));
  const lunchStarchyVeg = starchyVegFallback.find((s) => canPlaceFoodInMeal('Lunch', s, tracking));

  if (lunchRice) {
    const primaryLunchRice = lunchRice;
    const lunchCarbBudget = Math.min(
      remainingDailyKcal,
      Math.round(mealBudgets.Lunch * 0.45)
    );
    // Reserve some rice for Dinner if Bread is not available and enough rice exists
    const shareWithDinner = !hasBreadMain && canSplitFood(primaryLunchRice, 2);
    const maxLunchRiceGrams = shareWithDinner
      ? Math.round(primaryLunchRice.availableGrams * 0.55)
      : primaryLunchRice.remainingGrams;
    const savedRemain = primaryLunchRice.remainingGrams;
    primaryLunchRice.remainingGrams = Math.min(primaryLunchRice.remainingGrams, Math.max(primaryLunchRice.meta.minPortion, maxLunchRiceGrams));
    assignPortionToBudget('Lunch', primaryLunchRice, Math.min(remainingDailyKcal, Math.max(120, lunchCarbBudget)));
    primaryLunchRice.remainingGrams = savedRemain - (tracking.Lunch.items.get(primaryLunchRice.foodId) || 0);
  } else if (lunchBread) {
    const breadEntry = lunchBread;
    const slotsCount = canSplitFood(breadEntry, 3) ? 3 : canSplitFood(breadEntry, 2) ? 2 : 1;
    const maxLunchGrams = slotsCount >= 2 ? Math.round(breadEntry.availableGrams * 0.4) : breadEntry.remainingGrams;
    const lunchCarbBudget = Math.min(
      remainingDailyKcal,
      Math.round(mealBudgets.Lunch * 0.45),
      calculateDietFoodCalories(breadEntry.food.caloriesPer100g, maxLunchGrams)
    );
    assignPortionToBudget('Lunch', breadEntry, Math.min(remainingDailyKcal, Math.max(90, lunchCarbBudget)));
  } else if (lunchNoodle) {
    assignPortionToBudget('Lunch', lunchNoodle, Math.min(remainingDailyKcal, Math.round(mealBudgets.Lunch * 0.45)));
  } else if (lunchStarchyVeg) {
    assignPortionToBudget('Lunch', lunchStarchyVeg, Math.min(remainingDailyKcal, Math.round(mealBudgets.Lunch * 0.3)));
  }

  // 1B. Breakfast Carb: prefer Bread / Oats / Chira, then Noodles/Pasta, else Rice
  const bkBread = breadMains.find((b) => b.remainingGrams > 0 && canPlaceFoodInMeal('Breakfast', b, tracking));
  const bkDryRice = dryRiceCarbs.find((d) => d.remainingGrams >= d.meta.minPortion && canPlaceFoodInMeal('Breakfast', d, tracking));
  const bkNoodle = noodleCarbs.find((n) => n.remainingGrams >= n.meta.minPortion && canPlaceFoodInMeal('Breakfast', n, tracking));
  const bkRice = riceMains.find((r) => r.remainingGrams >= r.meta.minPortion && canPlaceFoodInMeal('Breakfast', r, tracking));

  if (hasBreadMain && bkBread) {
    const breadForBk = bkBread;
    const hasDinnerCarbBackup =
      riceMains.some((r) => r.remainingGrams >= r.meta.minPortion) ||
      breadMains.some((b) => b !== breadForBk && b.remainingGrams >= b.meta.minPortion);
    const maxBkGrams = !hasDinnerCarbBackup && breadForBk.remainingGrams >= breadForBk.meta.minPortion * 2
      ? Math.round(breadForBk.remainingGrams * 0.5)
      : breadForBk.remainingGrams;
    const bkBudget = Math.min(
      remainingDailyKcal,
      Math.round(mealBudgets.Breakfast * 0.5),
      calculateDietFoodCalories(breadForBk.food.caloriesPer100g, maxBkGrams)
    );
    assignPortionToBudget('Breakfast', breadForBk, Math.min(remainingDailyKcal, Math.max(90, bkBudget)));
  } else if (bkDryRice) {
    assignPortionToBudget('Breakfast', bkDryRice, Math.min(remainingDailyKcal, Math.round(mealBudgets.Breakfast * 0.35)));
  } else if (bkNoodle) {
    assignPortionToBudget('Breakfast', bkNoodle, Math.min(remainingDailyKcal, Math.round(mealBudgets.Breakfast * 0.4)));
  } else if (bkRice) {
    // Only give Rice to Breakfast when Bread/Chira/Noodles aren't available and enough remains for Dinner too
    if (!hasBreadMain && bkRice.remainingGrams >= bkRice.meta.minPortion * 2) {
      const bkRiceCap = Math.round(bkRice.remainingGrams * 0.45);
      const bkBudget = Math.min(
        remainingDailyKcal,
        Math.round(mealBudgets.Breakfast * 0.45),
        calculateDietFoodCalories(bkRice.food.caloriesPer100g, bkRiceCap)
      );
      assignPortionToBudget('Breakfast', bkRice, Math.min(remainingDailyKcal, Math.max(80, bkBudget)));
    }
  }

  // 1C. Dinner Carb: use remaining Rice, Bread, or compatible Pasta/Noodles
  const dinnerRice = riceMains.find((r) => r.remainingGrams >= r.meta.minPortion && canPlaceFoodInMeal('Dinner', r, tracking));
  const dinnerBread = breadMains.find((b) => b.remainingGrams >= b.meta.minPortion && canPlaceFoodInMeal('Dinner', b, tracking));
  const dinnerNoodle = noodleCarbs.find((n) => n.remainingGrams >= n.meta.minPortion && canPlaceFoodInMeal('Dinner', n, tracking));
  const dinnerStarchyVeg = starchyVegFallback.find((s) => s.remainingGrams >= s.meta.minPortion && canPlaceFoodInMeal('Dinner', s, tracking));

  if (dinnerRice) {
    assignPortionToBudget('Dinner', dinnerRice, Math.min(remainingDailyKcal, Math.round(mealBudgets.Dinner * 0.45)));
  } else if (dinnerBread) {
    assignPortionToBudget('Dinner', dinnerBread, Math.min(remainingDailyKcal, Math.round(mealBudgets.Dinner * 0.45)));
  } else if (dinnerNoodle) {
    assignPortionToBudget('Dinner', dinnerNoodle, Math.min(remainingDailyKcal, Math.round(mealBudgets.Dinner * 0.4)));
  } else if (dinnerStarchyVeg) {
    assignPortionToBudget('Dinner', dinnerStarchyVeg, Math.min(remainingDailyKcal, Math.round(mealBudgets.Dinner * 0.3)));
  }

  // Also ensure Breakfast didn't miss out on a leftover carb if Breakfast still has no carb
  if (!tracking.Breakfast.hasCarb) {
    const anyLeftoverCarb = [...breadMains, ...riceMains, ...dryRiceCarbs, ...noodleCarbs, ...starchyVegFallback].find(
      (c) =>
        c.remainingGrams > 0 &&
        canPlaceFoodInMeal('Breakfast', c, tracking) &&
        (c.remainingGrams >= c.meta.minPortion || (!tracking.Lunch.hasCarb && !tracking.Dinner.hasCarb))
    );
    if (anyLeftoverCarb) {
      assignPortionToBudget('Breakfast', anyLeftoverCarb, Math.min(remainingDailyKcal, Math.round(mealBudgets.Breakfast * 0.45)));
    }
  }

  // --- STAGE 2: PROTEIN DISTRIBUTION ACROSS BREAKFAST, LUNCH, DINNER ---
  const eggProteins = entries.filter((e) => e.food.category === 'Egg');
  const fishProteins = entries.filter((e) => e.food.category === 'Fish');
  const meatProteins = entries.filter((e) => e.food.category === 'Meat');
  const lentilProteins = entries.filter((e) => e.food.category === 'Lentils');
  const dairyProteins = entries.filter((e) => e.meta.isProteinDairy);
  const vegProteins = entries.filter((e) => PROTEIN_VEG_IDS.has(e.food.id));
  const otherProteins = entries.filter(
    (e) =>
      e.meta.isProtein &&
      e.food.category !== 'Egg' &&
      e.food.category !== 'Fish' &&
      e.food.category !== 'Meat' &&
      e.food.category !== 'Lentils' &&
      !e.meta.isProteinDairy &&
      !PROTEIN_VEG_IDS.has(e.food.id)
  );
  // Keep combo rice/bread/pasta proteins in main protein stages,
  // and defer snack-tagged proteins (e.g. chips, nuggets) until after vegetables/fruits.
  const mealOtherProteins = otherProteins.filter((e) => !e.meta.isSnackEligible);
  const snackProteins = otherProteins.filter((e) => e.meta.isSnackEligible);

  // Determine ordered protein candidates for each main meal
  const getCandidatesForMeal = (mealName) => {
    const mealHasRice = Array.from(tracking[mealName].items.keys()).some((id) => PURE_RICE_MAIN_IDS.has(id) || COMBO_RICE_MAIN_IDS.has(id));
    if (mealName === 'Breakfast') {
      return [
        ...eggProteins,
        ...dairyProteins,
        ...lentilProteins,
        ...meatProteins,
        ...mealOtherProteins,
        ...vegProteins,
        ...fishProteins, // last resort if no other Breakfast protein exists
        ...snackProteins,
      ];
    }
    if (mealName === 'Lunch') {
      return [
        ...fishProteins,
        ...meatProteins,
        ...lentilProteins,
        ...vegProteins,
        ...eggProteins,
        ...mealOtherProteins,
        ...dairyProteins,
        ...snackProteins,
      ];
    }
    // Dinner
    return [
      ...meatProteins,
      ...(mealHasRice ? fishProteins : []),
      ...lentilProteins,
      ...fishProteins,
      ...eggProteins,
      ...vegProteins,
      ...mealOtherProteins,
      ...dairyProteins,
      ...snackProteins,
    ];
  };

  // Pass 2A: Give every main meal 1 primary protein before doubling up on any meal.
  // Order Lunch -> Breakfast -> Dinner so Egg claims Breakfast cleanly and Fish/Meat cover Lunch/Dinner.
  const proteinAssignOrder = ['Breakfast', 'Lunch', 'Dinner'];
  proteinAssignOrder.forEach((mealName) => {
    if (tracking[mealName].hasProtein || remainingDailyKcal <= 20) return;

    const candidates = getCandidatesForMeal(mealName).filter((c) => canPlaceFoodInMeal(mealName, c, tracking));
    // Prefer items not yet used in another meal, OR items with enough remainingGrams to split cleanly
    const chosen =
      candidates.find((c) => c.remainingGrams === c.availableGrams && c.remainingGrams > 0) ||
      candidates.find((c) => c.remainingGrams >= c.meta.minPortion) ||
      candidates.find((c) => c.remainingGrams > 0);

    if (!chosen) return;

    const otherMealsWaitingForProtein = proteinAssignOrder.filter(
      (m) => m !== mealName && !tracking[m].hasProtein
    ).length;

    let capGrams = chosen.remainingGrams;
    const isOnlyProteinSourceLeft =
      entries.filter((e) => e.meta.isProtein && e.remainingGrams > 0).length === 1;

    if (isOnlyProteinSourceLeft && otherMealsWaitingForProtein > 0 && canSplitFood(chosen, 2)) {
      capGrams = Math.max(chosen.meta.minPortion, Math.floor(chosen.remainingGrams / (otherMealsWaitingForProtein + 1)));
    } else if (chosen.meta.discreteUnit > 0 && chosen.remainingGrams >= chosen.meta.discreteUnit * 2 && otherMealsWaitingForProtein > 0 && entries.filter((e) => e.meta.isProtein && e.remainingGrams > 0).length <= 2) {
      capGrams = chosen.meta.discreteUnit;
    }

    const mealRoom = getMealRemainingBudget(tracking[mealName].kcal, mealBudgets[mealName], remainingDailyKcal);
    if (mealRoom < 25) return;

    const saved = chosen.remainingGrams;
    chosen.remainingGrams = Math.min(saved, capGrams);
    const mealProteinBudget = Math.min(
      remainingDailyKcal,
      Math.max(Math.min(90, mealRoom), mealRoom * 0.6)
    );
    assignPortionToBudget(mealName, chosen, mealProteinBudget);
    chosen.remainingGrams = saved - (tracking[mealName].items.get(chosen.foodId) || 0);
  });

  // Pass 2B: Distribute complementary plant protein (Lentils / Dal) & remaining core proteins sensibly across Lunch & Dinner (then Breakfast)
  const shareableProteins = [...lentilProteins, ...fishProteins, ...meatProteins, ...eggProteins, ...vegProteins, ...mealOtherProteins].filter(
    (p) => p.remainingGrams >= p.meta.minPortion && !tracking.Lunch.items.has(p.foodId) && !tracking.Dinner.items.has(p.foodId)
  );
  shareableProteins.forEach((p) => {
    if (remainingDailyKcal < 40) return;
    // Skip pairing Fish with Bread-only meal if Rice meals exist unless needed
    const targets = MAIN_MEAL_ORDER.filter((m) => {
      if (tracking[m].items.has(p.foodId)) return false;
      if (!canPlaceFoodInMeal(m, p, tracking)) return false;
      const room = getMealRemainingBudget(tracking[m].kcal, mealBudgets[m], remainingDailyKcal);
      return room >= 45;
    }).sort((a, b) => {
      // Favor meals with fewer protein items, and Lunch/Dinner over Breakfast for dal/meat/fish
      const aCount = Array.from(tracking[a].items.keys()).filter((id) => {
        const f = foodDatabase.find((x) => x.id === id);
        return f && classifyDietFood(f).isProtein;
      }).length;
      const bCount = Array.from(tracking[b].items.keys()).filter((id) => {
        const f = foodDatabase.find((x) => x.id === id);
        return f && classifyDietFood(f).isProtein;
      }).length;
      if (aCount !== bCount) return aCount - bCount;
      const order = p.food.category === 'Egg' ? ['Breakfast', 'Lunch', 'Dinner'] : ['Lunch', 'Dinner', 'Breakfast'];
      return order.indexOf(a) - order.indexOf(b);
    });

    if (targets.length >= 2 && canSplitFood(p, 2)) {
      const firstHalf = Math.floor(p.remainingGrams / 2);
      const saved = p.remainingGrams;
      p.remainingGrams = firstHalf;
      assignPortionToBudget(targets[0], p, Math.min(180, getMealRemainingBudget(tracking[targets[0]].kcal, mealBudgets[targets[0]], remainingDailyKcal)));
      p.remainingGrams = saved - (tracking[targets[0]].items.get(p.foodId) || 0);
      if (p.remainingGrams >= p.meta.minPortion) {
        assignPortionToBudget(targets[1], p, Math.min(180, getMealRemainingBudget(tracking[targets[1]].kcal, mealBudgets[targets[1]], remainingDailyKcal)));
      }
    } else if (targets.length >= 1) {
      assignPortionToBudget(targets[0], p, Math.min(200, getMealRemainingBudget(tracking[targets[0]].kcal, mealBudgets[targets[0]], remainingDailyKcal)));
    }
  });

  // --- STAGE 3: VEGETABLES / FIBRE ACROSS MAIN MEALS ---
  const saladVegs = entries.filter((e) => e.meta.isSaladVeg && e.remainingGrams > 0);
  const nonStarchyVegs = entries.filter((e) => e.meta.isVeg && !e.meta.isSaladVeg && !e.meta.isStarchyVeg && e.remainingGrams > 0);
  const starchyVegs = entries.filter((e) => e.meta.isStarchyVeg && e.remainingGrams > 0);

  // Give Lunch & Dinner vegetables first, splitting large veg items; put salads/fruit in Breakfast/Dinner
  const orderedVegs = [...nonStarchyVegs, ...starchyVegs, ...saladVegs];
  orderedVegs.forEach((v) => {
    if (v.remainingGrams <= 0 || remainingDailyKcal <= 5) return;
    const prefMeals = v.meta.isSaladVeg ? ['Dinner', 'Breakfast', 'Lunch'] : ['Lunch', 'Dinner', 'Breakfast'];
    const mealsNeedingVeg = prefMeals.filter((m) => !tracking[m].hasVeg && !tracking[m].items.has(v.foodId));
    const mealsPool = mealsNeedingVeg.length > 0 ? mealsNeedingVeg : prefMeals.filter((m) => !tracking[m].items.has(v.foodId));
    if (mealsPool.length === 0) return;

    const splitCount = mealsPool.length >= 2 && canSplitFood(v, 2) ? (mealsPool.length >= 3 && canSplitFood(v, 3) && orderedVegs.length === 1 ? 3 : 2) : 1;
    const shareGrams = Math.floor(v.remainingGrams / splitCount);

    for (let i = 0; i < splitCount; i++) {
      const mName = mealsPool[i];
      if (!mName || v.remainingGrams <= 0 || remainingDailyKcal <= 5) break;
      const room = getMealRemainingBudget(tracking[mName].kcal, mealBudgets[mName], remainingDailyKcal);
      if (room < 15) continue;
      const budget = Math.min(room, Math.max(25, calculateDietFoodCalories(v.food.caloriesPer100g, shareGrams)));
      const saved = v.remainingGrams;
      v.remainingGrams = i === splitCount - 1 ? saved : Math.min(saved, shareGrams);
      assignPortionToBudget(mName, v, budget);
      v.remainingGrams = saved - (tracking[mName].items.get(v.foodId) || 0);
    }
  });

  // Add Whole Fruit or Yogurt to main meals when missing Veg/Fruit or when extra pantry items remain
  if (!tracking.Breakfast.hasVeg && !tracking.Breakfast.hasFruit) {
    const breakfastFruit = fruitItems.find((f) => f.remainingGrams >= f.meta.minPortion);
    if (breakfastFruit && remainingDailyKcal >= 35) {
      const room = getMealRemainingBudget(tracking.Breakfast.kcal, mealBudgets.Breakfast, remainingDailyKcal);
      if (room >= 35) {
        const maxSplit = fruitItems.length === 1 && canSplitFood(breakfastFruit, 2) ? Math.floor(breakfastFruit.remainingGrams / 2) : breakfastFruit.remainingGrams;
        const saved = breakfastFruit.remainingGrams;
        breakfastFruit.remainingGrams = Math.min(saved, maxSplit);
        assignPortionToBudget('Breakfast', breakfastFruit, Math.min(110, room));
        breakfastFruit.remainingGrams = saved - (tracking.Breakfast.items.get(breakfastFruit.foodId) || 0);
      }
    }
  }

  // If Breakfast is still noticeably below its budget and pantry has spare Whole Fruit or Yogurt/Milk,
  // place a sensible serving into Breakfast before moving leftovers to Optional Snacks.
  if (tracking.Breakfast.kcal < mealBudgets.Breakfast * 0.8 && remainingDailyKcal >= 45) {
    const breakfastBonusCandidates = [...fruitItems, ...dairyProteins].filter(
      (e) => e.remainingGrams >= e.meta.minPortion && !tracking.Breakfast.items.has(e.foodId)
    );
    for (const bonus of breakfastBonusCandidates) {
      if (tracking.Breakfast.kcal >= mealBudgets.Breakfast * 0.9 || remainingDailyKcal < 40) break;
      const room = getMealRemainingBudget(tracking.Breakfast.kcal, mealBudgets.Breakfast, remainingDailyKcal);
      if (room < 35) break;
      const maxKeepHalf = canSplitFood(bonus, 2) ? Math.floor(bonus.remainingGrams / 2) : bonus.remainingGrams;
      const saved = bonus.remainingGrams;
      bonus.remainingGrams = Math.min(saved, maxKeepHalf);
      assignPortionToBudget('Breakfast', bonus, Math.min(120, room));
      bonus.remainingGrams = saved - (tracking.Breakfast.items.get(bonus.foodId) || 0);
    }
  }

  // --- STAGE 4: OPTIONAL SNACKS (Only if suitable items remain AND calories fit within daily target) ---
  if (remainingDailyKcal >= 25) {
    const snackCandidates = entries.filter((e) => e.meta.isSnackEligible && e.remainingGrams > 0);
    const isUnallocated = (e) => e.remainingGrams >= e.availableGrams;
    // Prefer unallocated pantry foods (usedGrams === 0) over already-assigned items,
    // and keep dedicated nuts/fruits/yogurts ahead of Snacks, dry-rice snacks, desserts, or empty drinks
    snackCandidates.sort((a, b) => {
      const aUsed = isUnallocated(a) ? 0 : 1;
      const bUsed = isUnallocated(b) ? 0 : 1;
      if (aUsed !== bUsed) return aUsed - bUsed;

      const rank = (e) => {
        if (e.meta.isNutSnack) return 1;
        if (e.meta.isWholeFruit) return 2;
        if (YOGURT_PROTEIN_IDS.has(e.food.id)) return 3;
        if (e.food.category === 'Snacks') return 4;
        if (e.meta.isDryRiceSnack) return 5;
        if (e.meta.isDessertDairy) return 6;
        return 7;
      };
      return rank(a) - rank(b);
    });

    const maxSnackItems = 2;
    let addedSnackCount = 0;
    const effectiveSnackCap = Math.min(
      remainingDailyKcal,
      snackBudget > 0 ? Math.max(snackBudget, Math.min(200, Math.round(targetKcal * 0.12))) : Math.min(180, remainingDailyKcal)
    );

    for (let i = 0; i < snackCandidates.length; i++) {
      const sc = snackCandidates[i];
      if (addedSnackCount >= maxSnackItems) break;
      if (remainingDailyKcal < 20 || tracking.Snack.kcal >= effectiveSnackCap) break;
      if (!canPlaceFoodInMeal('Snack', sc, tracking)) continue;
      const snackRoom = Math.min(remainingDailyKcal, effectiveSnackCap - tracking.Snack.kcal);
      if (snackRoom < 20) break;

      const minViableGrams = Math.min(sc.meta.minPortion, sc.availableGrams);
      const minScKcal =
        sc.food.caloriesPer100g > 0
          ? calculateDietFoodCalories(sc.food.caloriesPer100g, minViableGrams)
          : 0;
      if (minScKcal > snackRoom) continue;

      // Share snack allowance across up to maxSnackItems when another compatible candidate can coexist
      const remainingSlots = maxSnackItems - addedSnackCount;
      let desiredSnackBudget = snackRoom;
      if (remainingSlots > 1 && snackRoom >= minScKcal + 25) {
        const splitBudget = Math.max(Math.ceil(minScKcal), Math.floor(snackRoom / remainingSlots));
        const remainingAfterFirst = snackRoom - splitBudget;
        const hasCoexistingCandidate = snackCandidates.slice(i + 1).some((other) => {
          if (other.remainingGrams <= 0) return false;
          if (FRIED_POTATO_SIDE_IDS.has(sc.foodId) && FRIED_POTATO_SIDE_IDS.has(other.foodId)) return false;
          if (STANDALONE_MEAL_IDS.has(sc.foodId) && STANDALONE_MEAL_IDS.has(other.foodId)) return false;
          const otherMinG = Math.min(other.meta.minPortion, other.availableGrams);
          const otherMinKcal =
            other.food.caloriesPer100g > 0
              ? calculateDietFoodCalories(other.food.caloriesPer100g, otherMinG)
              : 0;
          return otherMinKcal <= remainingAfterFirst;
        });
        if (hasCoexistingCandidate) {
          desiredSnackBudget = Math.min(snackRoom, splitBudget);
        }
      }

      const maxGramsByBudget =
        sc.food.caloriesPer100g > 0
          ? Math.floor((desiredSnackBudget * 100) / sc.food.caloriesPer100g)
          : sc.remainingGrams;
      const savedRemain = sc.remainingGrams;
      sc.remainingGrams = Math.min(savedRemain, Math.max(0, maxGramsByBudget));
      const added = assignPortionToBudget('Snack', sc, desiredSnackBudget, { allowWholeSmall: false });
      sc.remainingGrams = savedRemain - (tracking.Snack.items.get(sc.foodId) || 0);
      if (added > 0) {
        addedSnackCount += 1;
      }
    }
  }

  // --- STAGE 5: BALANCE CALORIE TOP-UP ACROSS MAIN MEALS TOWARD TARGET ---
  // Pass 5A: When daily calories remain meaningfully below target, consider eligible unallocated pantry foods
  // (usedGrams === 0) within each meal's remaining budget & portion limits before merely sizing up existing foods.
  if (remainingDailyKcal >= 40) {
    const isUnallocatedMainCandidate = (e) => {
      if (e.remainingGrams < e.availableGrams || e.remainingGrams <= 0) return false;
      if (e.food.caloriesPer100g <= 0) return false;
      return (
        e.meta.isCarbStaple ||
        e.meta.isProtein ||
        e.meta.isVeg ||
        e.meta.isStarchyVeg ||
        e.meta.isWholeFruit ||
        e.meta.isDryRiceSnack
      );
    };

    const candidatePriority = (e) => {
      if (e.meta.isCarbStaple) return 4;
      if (e.meta.isProtein) return 3;
      if (e.meta.isVeg || e.meta.isStarchyVeg) return 2;
      return 1;
    };

    const unallocatedCandidates = entries
      .filter(isUnallocatedMainCandidate)
      .sort((a, b) => candidatePriority(b) - candidatePriority(a));

    for (const cand of unallocatedCandidates) {
      if (remainingDailyKcal < 40) break;

      const sortedMeals = MAIN_MEAL_ORDER.slice().sort(
        (a, b) => (mealBudgets[b] - tracking[b].kcal) - (mealBudgets[a] - tracking[a].kcal)
      );

      for (const mealName of sortedMeals) {
        if (tracking[mealName].items.has(cand.foodId)) continue;
        if (!canPlaceFoodInMeal(mealName, cand, tracking)) continue;

        const mealRoom = mealBudgets[mealName] - tracking[mealName].kcal;
        const effectiveRoom = Math.min(remainingDailyKcal, mealRoom);
        if (effectiveRoom < 35) continue;

        const minViableGrams =
          cand.meta.discreteUnit > 0 && cand.remainingGrams >= cand.meta.discreteUnit
            ? cand.meta.discreteUnit
            : Math.min(cand.remainingGrams, cand.meta.minPortion);
        const minViableKcal = calculateDietFoodCalories(cand.food.caloriesPer100g, minViableGrams);
        if (minViableKcal > effectiveRoom) continue;

        const maxByRoom = Math.floor((effectiveRoom * 100) / cand.food.caloriesPer100g);
        const maxGrams = Math.min(cand.remainingGrams, cand.meta.maxMealPortion, maxByRoom);
        if (maxGrams < minViableGrams || maxGrams <= 0) continue;

        let targetGrams = Math.min(
          maxGrams,
          Math.max(minViableGrams, Math.round((effectiveRoom * 100) / cand.food.caloriesPer100g))
        );
        if (cand.meta.discreteUnit > 0 && maxGrams >= cand.meta.discreteUnit) {
          const units = Math.max(1, Math.floor(targetGrams / cand.meta.discreteUnit));
          targetGrams = Math.min(maxGrams, units * cand.meta.discreteUnit);
        }

        if (targetGrams > 0 && addAllocation(mealName, cand, targetGrams) > 0) {
          break;
        }
      }
    }
  }

  // Pass 5B: If calories remain below target and main meals still have assigned foods with pantry remainingGrams,
  // gently top up toward 27% / 40% / 33% without blowing past target or giving snacks all calories.
  let progress = true;
  let guard = 0;
  while (remainingDailyKcal >= 25 && progress && guard < 40) {
    progress = false;
    guard += 1;

    // Pick the main meal furthest below its target share that has top-up headroom
    const sortedMeals = MAIN_MEAL_ORDER.slice().sort(
      (a, b) => (mealBudgets[b] - tracking[b].kcal) - (mealBudgets[a] - tracking[a].kcal)
    );

    for (const mealName of sortedMeals) {
      if (remainingDailyKcal < 25) break;
      const mealShortfall = mealBudgets[mealName] - tracking[mealName].kcal;
      if (mealShortfall < 15) continue;

      // Prefer topping up staples first, then proteins/veg already in that meal
      const mealFoodIds = Array.from(tracking[mealName].items.keys());
      const topUpCandidates = entries
        .filter((e) => mealFoodIds.includes(e.foodId) && e.remainingGrams > 0 && e.food.caloriesPer100g > 0 && e.meta.discreteUnit === 0)
        .sort((a, b) => {
          const score = (x) => (x.meta.isCarbStaple ? 3 : x.meta.isProtein ? 2 : 1);
          return score(b) - score(a);
        });

      for (const cand of topUpCandidates) {
        const currentGrams = tracking[mealName].items.get(cand.foodId) || 0;
        const maxExtra = Math.min(
          cand.remainingGrams,
          Math.max(0, Math.round(cand.meta.maxMealPortion * 1.25) - currentGrams)
        );
        if (maxExtra <= 5) continue;

        const maxByDaily = Math.floor((remainingDailyKcal * 100) / cand.food.caloriesPer100g);
        const maxStepExtra = Math.min(maxExtra, maxByDaily);
        if (maxStepExtra <= 0) continue;

        const stepKcal = Math.min(35, remainingDailyKcal, mealShortfall + 15);
        const stepGrams = Math.min(maxStepExtra, Math.max(5, Math.round((stepKcal * 100) / cand.food.caloriesPer100g)));
        if (stepGrams > 0) {
          addAllocation(mealName, cand, stepGrams);
          progress = true;
          break;
        }
      }
      if (progress) break;
    }
  }

  // Pass 5C: Controlled fallback for unallocated Snacks/Drinks ONLY when healthy foods/top-ups
  // are done and meaningful daily calorie headroom still remains.
  if (remainingDailyKcal >= 45) {
    const fallbackCandidates = entries
      .filter(
        (e) =>
          e.remainingGrams >= e.availableGrams &&
          e.remainingGrams > 0 &&
          e.food.caloriesPer100g > 0 &&
          e.meta.isSnackEligible
      )
      .sort((a, b) => {
        const rank = (e) => {
          if (e.meta.isNutSnack || e.meta.isWholeFruit || YOGURT_PROTEIN_IDS.has(e.food.id)) return 1;
          if (e.meta.isProtein) return 2;
          if (e.meta.isDryRiceSnack) return 3;
          if (e.food.category === 'Snacks') return 4;
          if (e.meta.isDessertDairy) return 5;
          return 6;
        };
        return rank(a) - rank(b);
      });

    const maxFallbackItems = 2;
    let addedFallbackCount = 0;

    for (const cand of fallbackCandidates) {
      if (addedFallbackCount >= maxFallbackItems || remainingDailyKcal < 45) break;

      const minViableGrams = Math.min(cand.remainingGrams, cand.meta.minPortion);
      const minViableKcal = calculateDietFoodCalories(cand.food.caloriesPer100g, minViableGrams);
      if (minViableKcal > remainingDailyKcal) continue;

      let placed = false;

      // Never place pure drinks into main meals (Breakfast/Lunch/Dinner)
      if (!(cand.meta.isDrink && !cand.meta.isProteinDairy)) {
        const sortedMeals = MAIN_MEAL_ORDER.slice().sort(
          (a, b) => (mealBudgets[b] - tracking[b].kcal) - (mealBudgets[a] - tracking[a].kcal)
        );
        for (const mealName of sortedMeals) {
          if (tracking[mealName].items.has(cand.foodId)) continue;
          if (!canPlaceFoodInMeal(mealName, cand, tracking)) continue;
          const mealRoom = mealBudgets[mealName] - tracking[mealName].kcal;
          const effectiveRoom = Math.min(remainingDailyKcal, mealRoom);
          if (effectiveRoom < 40 || minViableKcal > effectiveRoom) continue;

          const maxByRoom = Math.floor((effectiveRoom * 100) / cand.food.caloriesPer100g);
          const maxGrams = Math.min(cand.remainingGrams, cand.meta.maxMealPortion, maxByRoom);
          if (maxGrams < minViableGrams || maxGrams <= 0) continue;

          const targetGrams = Math.min(
            maxGrams,
            Math.max(minViableGrams, Math.round((effectiveRoom * 100) / cand.food.caloriesPer100g))
          );
          if (targetGrams > 0 && addAllocation(mealName, cand, targetGrams) > 0) {
            placed = true;
            addedFallbackCount += 1;
            break;
          }
        }
      }

      // Optional Snack fallback when main meals are closed and substantial calories still remain
      if (
        !placed &&
        !tracking.Snack.items.has(cand.foodId) &&
        canPlaceFoodInMeal('Snack', cand, tracking) &&
        tracking.Snack.items.size < 3 &&
        remainingDailyKcal >= 60 &&
        targetKcal - remainingDailyKcal < Math.round(targetKcal * 0.75)
      ) {
        const extraSnackCap = Math.min(remainingDailyKcal, Math.round(targetKcal * 0.15));
        if (minViableKcal <= extraSnackCap) {
          const maxByRoom = Math.floor((extraSnackCap * 100) / cand.food.caloriesPer100g);
          const maxGrams = Math.min(cand.remainingGrams, cand.meta.maxMealPortion, maxByRoom);
          if (maxGrams >= minViableGrams && addAllocation('Snack', cand, maxGrams) > 0) {
            addedFallbackCount += 1;
          }
        }
      }
    }
  }

  // Final safety: If assigned items exceeded targetKcal by > 40 kcal (e.g. from Snack or tight budget),
  // trim Snack first so snack addition never makes the daily total exceed target.
  const trimExcess = () => {
    const buildCheck = buildMealResultOutput(tracking);
    let excess = Math.round(buildCheck.plannedCalories) - targetKcal;
    if (excess <= 0) return;

    // 1. Trim Snack first
    if (tracking.Snack.items.size > 0) {
      const snackIds = Array.from(tracking.Snack.items.keys());
      for (const fid of snackIds) {
        if (excess <= 0) break;
        const g = tracking.Snack.items.get(fid) || 0;
        const food = foodDatabase.find((f) => f.id === fid);
        if (!food || food.caloriesPer100g <= 0) continue;
        const itemKcal = calculateDietFoodCalories(food.caloriesPer100g, g);
        if (itemKcal <= excess + 10) {
          tracking.Snack.items.delete(fid);
          excess -= Math.round(itemKcal);
        } else {
          const trimG = Math.ceil((excess * 100) / food.caloriesPer100g);
          const nextG = g - trimG;
          if (nextG < 10) {
            tracking.Snack.items.delete(fid);
            excess -= Math.round(itemKcal);
          } else {
            tracking.Snack.items.set(fid, nextG);
            excess -= Math.round(calculateDietFoodCalories(food.caloriesPer100g, trimG));
          }
        }
      }
    }
  };
  trimExcess();

  const { meals, plannedCalories } = buildMealResultOutput(tracking);
  const balance = evaluatePlanBalance(tracking, entries, plannedCalories, targetKcal);

  return {
    meals,
    plannedCalories,
    balanceWarnings: balance.warnings,
    missingRoles: balance.missingRoles,
  };
}

/**
 * Legacy-compatible exported helper: allocates pantry foods using the balanced planner
 * and aggregates per-food totals.
 */
export function allocateFoodPortions(availableFoods, plannerTarget) {
  const { meals, plannedCalories } = buildBalancedPlanInternal(availableFoods, plannerTarget);
  const totals = new Map();
  DIET_MEAL_ORDER.forEach((mealName) => {
    (meals[mealName] || []).forEach((item) => {
      totals.set(item.foodId, (totals.get(item.foodId) || 0) + item.allocatedGrams);
    });
  });

  const allocatedFoods = [];
  totals.forEach((grams, foodId) => {
    allocatedFoods.push({ foodId, allocatedGrams: grams });
  });

  return {
    allocatedFoods,
    plannedCalories,
  };
}

/**
 * Legacy-compatible helper preserved for external callers.
 */
export function distributeIntoMeals(allocatedFoods) {
  const totalKcal = calculateTotalAvailableCalories(allocatedFoods);
  const { meals } = buildBalancedPlanInternal(allocatedFoods, Math.max(totalKcal, 1500));
  return meals;
}

/**
 * Generates up to 3 deterministic suggested food additions prioritized by missing nutritional roles.
 */
export function generateSuggestedAdditions(remainingCalories, availableFoods, missingRoles = []) {
  const providedIds = (Array.isArray(availableFoods) ? availableFoods : []).map((f) => f.foodId);
  const validFoods = foodDatabase.filter(
    (f) => !providedIds.includes(f.id) && f.caloriesPer100g > 0
  );
  if (validFoods.length === 0) return null;

  const PREFERRED_SUGGESTION_IDS = [
    'f45', 'f38', 'f43', 'f6', 'f46', 'f47', // Proteins: Boiled Egg, Rui Fish, Chicken Curry, Red Lentil Dal, Plain Yogurt, Cow Milk
    'f24', 'f74', 'f28', 'f12', // Veg: Spinach Fry, Mixed Veg, Cucumber Salad, Bottle Gourd
    'f1', 'f3', 'f2', // Carbs: Plain Rice, Whole Wheat Roti, Brown Rice
    'f33', 'f31', 'f36', // Fruits: Banana, Guava, Apple
  ];

  const pickBestFromCategories = (cats, predicate = () => true) => {
    const matches = validFoods.filter((f) => cats.includes(f.category) && predicate(f));
    if (matches.length === 0) return null;
    matches.sort((a, b) => {
      const aPref = PREFERRED_SUGGESTION_IDS.indexOf(a.id);
      const bPref = PREFERRED_SUGGESTION_IDS.indexOf(b.id);
      if (aPref !== -1 || bPref !== -1) {
        if (aPref === -1) return 1;
        if (bPref === -1) return -1;
        return aPref - bPref;
      }
      const aClassic = parseInt(a.id.slice(1), 10) <= 90 ? 1 : 0;
      const bClassic = parseInt(b.id.slice(1), 10) <= 90 ? 1 : 0;
      if (aClassic !== bClassic) return bClassic - aClassic;
      return a.caloriesPer100g - b.caloriesPer100g;
    });
    return matches[0];
  };

  const selectedCandidates = [];
  const usedIds = new Set();

  const tryAdd = (food) => {
    if (food && !usedIds.has(food.id) && selectedCandidates.length < 3) {
      selectedCandidates.push(food);
      usedIds.add(food.id);
    }
  };

  if (missingRoles.includes('protein')) {
    tryAdd(pickBestFromCategories(['Egg', 'Fish', 'Meat', 'Lentils']));
    tryAdd(
      pickBestFromCategories(['Fish', 'Lentils', 'Egg', 'Dairy'], (f) => !usedIds.has(f.id) && !DESSERT_DAIRY_IDS.has(f.id))
    );
  }
  if (missingRoles.includes('veg')) {
    tryAdd(pickBestFromCategories(['Veg'], (f) => !STARCHY_VEG_IDS.has(f.id)));
  }
  if (missingRoles.includes('carb')) {
    tryAdd(pickBestFromCategories(['Rice', 'Bread'], (f) => PURE_RICE_MAIN_IDS.has(f.id) || f.category === 'Bread'));
  }

  // Fill remaining suggestion slots (up to 3) from balanced everyday categories if needed
  const fallbackOrder = [
    ['Egg', 'Fish', 'Lentils', 'Meat'],
    ['Fruit'],
    ['Dairy'],
    ['Veg'],
    ['Rice', 'Bread'],
  ];
  for (const cats of fallbackOrder) {
    if (selectedCandidates.length >= 3) break;
    tryAdd(
      pickBestFromCategories(
        cats,
        (f) => !usedIds.has(f.id) && !DESSERT_DAIRY_IDS.has(f.id) && !FRUIT_DRINK_IDS.has(f.id)
      )
    );
  }

  if (selectedCandidates.length === 0) return null;

  let remainingToFill = Math.max(0, remainingCalories);
  if (remainingToFill < 50) {
    // Role-based suggestions even when calories are close to target
    return selectedCandidates.map((candidate) => ({
      name: candidate.name,
      grams: Math.round(classifyDietFood(candidate).idealPortion),
      calories: Math.round(calculateDietFoodCalories(candidate.caloriesPer100g, classifyDietFood(candidate).idealPortion)),
      category: candidate.category,
    }));
  }

  const gapShare = remainingToFill / selectedCandidates.length;
  const suggestionsData = [];

  for (let i = 0; i < selectedCandidates.length; i++) {
    const candidate = selectedCandidates[i];
    let assignedKcal = Math.min(gapShare, remainingToFill);
    if (i === selectedCandidates.length - 1) {
      assignedKcal = remainingToFill;
    }

    if (assignedKcal <= 0) break;

    remainingToFill -= assignedKcal;
    const grams = (assignedKcal * 100) / candidate.caloriesPer100g;

    suggestionsData.push({
      name: candidate.name,
      grams: Math.round(grams),
      calories: Math.round(assignedKcal),
      category: candidate.category,
    });
  }

  return suggestionsData;
}

export function getUnallocatedPantryFoods(availableFoods, meals, targetCalories, plannedCalories) {
  const normalized = normalizePantryList(availableFoods);
  if (normalized.length === 0) return [];

  const usedIds = new Set();
  DIET_MEAL_ORDER.forEach((mealName) => {
    const list = meals && Array.isArray(meals[mealName]) ? meals[mealName] : [];
    list.forEach((item) => {
      if (item && item.foodId && Number(item.allocatedGrams) > 0) {
        usedIds.add(item.foodId);
      }
    });
  });

  const safeTarget = Math.max(0, Math.round(Number(targetCalories) || 0));
  const safePlanned = Math.max(0, Math.round(Number(plannedCalories) || 0));
  const remainingToTarget = Math.max(0, safeTarget - safePlanned);

  const mealKcalTotals = { Breakfast: 0, Lunch: 0, Dinner: 0, Snack: 0 };
  DIET_MEAL_ORDER.forEach((mealName) => {
    const list = meals && Array.isArray(meals[mealName]) ? meals[mealName] : [];
    list.forEach((item) => {
      const f = foodDatabase.find((x) => x.id === item.foodId);
      if (f) {
        mealKcalTotals[mealName] += calculateDietFoodCalories(f.caloriesPer100g, item.allocatedGrams);
      }
    });
  });

  const snackCount = Array.isArray(meals?.Snack) ? meals.Snack.length : 0;
  const snackCap = Math.min(200, Math.round(safeTarget * 0.12));

  // Reconstruct lightweight tracking map to detect meal-compatibility exclusions accurately
  const mealTracking = createMealTracking();
  DIET_MEAL_ORDER.forEach((mealName) => {
    const list = meals && Array.isArray(meals[mealName]) ? meals[mealName] : [];
    list.forEach((item) => {
      if (item && item.foodId && Number(item.allocatedGrams) > 0) {
        mealTracking[mealName].items.set(item.foodId, item.allocatedGrams);
      }
    });
  });

  return normalized
    .filter((entry) => !usedIds.has(entry.foodId))
    .map((entry) => {
      const meta = classifyDietFood(entry.food);
      const minViableGrams =
        meta.discreteUnit > 0 && entry.availableGrams >= meta.discreteUnit
          ? meta.discreteUnit
          : Math.min(meta.minPortion, entry.availableGrams);
      const minViableKcal = Math.round(
        calculateDietFoodCalories(entry.food.caloriesPer100g, minViableGrams)
      );
      const totalEntryKcal = Math.round(
        calculateDietFoodCalories(entry.food.caloriesPer100g, entry.availableGrams)
      );

      const compatEntry = { ...entry, remainingGrams: entry.availableGrams, meta };
      const compatibleWithAnyMain = MAIN_MEAL_ORDER.some((m) =>
        canPlaceFoodInMeal(m, compatEntry, mealTracking)
      );
      const compatibleWithSnack = canPlaceFoodInMeal('Snack', compatEntry, mealTracking);

      let reason;
      if (remainingToTarget < 25) {
        reason = 'Daily calorie target already filled by higher-priority foods.';
      } else if (minViableKcal > remainingToTarget) {
        reason = `Minimum viable serving (${minViableGrams}g, ${minViableKcal} kcal) exceeds remaining calorie budget (${remainingToTarget} kcal).`;
      } else if (FRIED_POTATO_SIDE_IDS.has(entry.foodId) && !compatibleWithSnack) {
        reason = 'Omitted to avoid combining two fried potato sides (French Fries & Potato Wedges) together.';
      } else if (FRIED_POTATO_SIDE_IDS.has(entry.foodId) && !compatibleWithAnyMain) {
        reason = 'Optional fried potato side omitted (kept separate from Rice, Noodles, and Bread meals).';
      } else if (STANDALONE_MEAL_IDS.has(entry.foodId) && !compatibleWithAnyMain) {
        if (snackCount >= 2 || mealKcalTotals.Snack >= Math.max(120, snackCap - 25)) {
          reason = 'Omitted to avoid mixing a standalone Burger/Sandwich with Rice, Noodles, or Bread meals.';
        } else {
          reason = 'Kept separate from Rice/Noodles/Bread meals under standalone meal compatibility rules.';
        }
      } else if (meta.isNoodleCarb && !compatibleWithAnyMain) {
        reason = 'Omitted to avoid combining Pasta/Noodles with Rice or another Noodle/Pasta dish in the same meal.';
      } else if (
        meta.isSnackEligible &&
        !meta.isCarbStaple &&
        !meta.isProtein &&
        !meta.isWholeFruit &&
        !meta.isDryRiceSnack
      ) {
        if (meta.isDrink && !meta.isProteinDairy) {
          reason = 'Optional drink omitted (prioritized solid foods within calorie target).';
        } else if (snackCount >= 2 || mealKcalTotals.Snack >= Math.max(120, snackCap - 25)) {
          reason = 'Optional snack allowance reached.';
        } else {
          reason = 'Optional snack omitted to preserve balanced meal limits.';
        }
      } else {
        reason = 'No suitable meal had enough remaining calorie room without exceeding your target.';
      }

      return {
        foodId: entry.foodId,
        name: entry.food.name,
        category: entry.food.category,
        availableGrams: entry.availableGrams,
        kcal: totalEntryKcal,
        reason,
      };
    });
}

export function resolveTargetStatus(calorieDifference) {
  if (Math.abs(calorieDifference) <= 50) return 'met';
  if (calorieDifference < -50) return 'under';
  return 'over';
}

export function buildDietPlan({ availableFoods, plannerTarget, targetSource }) {
  if (!plannerTarget || plannerTarget <= 0) {
    return {
      ok: false,
      error:
        targetSource === 'bmr'
          ? 'Please calculate your calorie goal in the BMR Calculator first.'
          : 'Please enter a valid manual daily target.',
    };
  }

  if (!Array.isArray(availableFoods) || availableFoods.length === 0) {
    return {
      ok: false,
      error: 'Please add at least one food before generating your plan.',
    };
  }

  const result = buildBalancedPlanInternal(availableFoods, plannerTarget);
  const targetCalories = Math.round(plannerTarget);
  const plannedCalories = Math.round(result.plannedCalories);
  const calorieDifference = plannedCalories - targetCalories;
  const targetStatus = resolveTargetStatus(calorieDifference);
  const unallocatedFoods = getUnallocatedPantryFoods(
    availableFoods,
    result.meals,
    targetCalories,
    plannedCalories
  );

  const suggestedAdditions =
    calorieDifference < -50 || result.missingRoles.length > 0
      ? generateSuggestedAdditions(
          Math.max(0, Math.abs(Math.min(0, calorieDifference))),
          availableFoods,
          result.missingRoles
        )
      : null;

  return {
    ok: true,
    planPayload: {
      targetSource,
      targetCalories,
      plannedCalories,
      calorieDifference,
      targetStatus,
      meals: result.meals,
      balanceWarnings: result.balanceWarnings,
      unallocatedFoods,
      suggestedAdditions,
    },
  };
}
