// ==========================================================================
// src/utils/storage.js - Guest LocalStorage Keys & Date Compatibility Helpers
// Preserves exact keys from Vanilla NutriCare BD for user data compatibility.
// ==========================================================================

export const STORAGE_KEYS = {
  GUEST_PROFILE: 'nutricare_profile_guest',
  LEGACY_GUEST_PROFILE: 'nutritrack_profile_guest',
  DAILY_FOOD_LOG: 'nutritrack_daily_log',
  FOOD_HISTORY: 'nutritrack_food_history',
  FOOD_MIGRATION: 'nutritrack_food_migrated_v2',
  WEIGHT_HISTORY: 'nutricare_weight_history',
  GUEST_DIET_PLAN: 'nutricare_guest_diet_plan',
  DIET_PANTRY: 'nutritrack_diet_pantry',
  DIET_TARGET_BMR: 'nutritrack_diet_target',
  DIET_TARGET_MANUAL: 'nutritrack_diet_manual_target',
  DIET_TARGET_SOURCE: 'nutritrack_diet_target_source',
  WELLNESS_TIP_INDEX: 'nutricare_last_wellness_tip_index',
  WELLNESS_TIP_DATE: 'nutricare_last_wellness_tip_date',
};

/**
 * Computes local browser calendar date in YYYY-MM-DD format.
 * Matches js/foodLog.js and js/home.js behavior.
 */
export function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes the calendar date in Bangladesh Standard Time (Asia/Dhaka, UTC+6).
 * Matches js/dietPlanner.js behavior for public.user_diet_plans.
 */
export function getBangladeshDate() {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = formatter.formatToParts(new Date());
    const year = parts.find((p) => p.type === 'year').value;
    const month = parts.find((p) => p.type === 'month').value;
    const day = parts.find((p) => p.type === 'day').value;
    return `${year}-${month}-${day}`;
  } catch {
    const now = new Date();
    const bdTime = new Date(now.getTime() + (6 * 60 + now.getTimezoneOffset()) * 60000);
    const y = bdTime.getFullYear();
    const m = String(bdTime.getMonth() + 1).padStart(2, '0');
    const d = String(bdTime.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}

export function createEmptyMealLog(dateStr) {
  return {
    date: dateStr || getTodayDateString(),
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: [],
  };
}

export function safeGetItem(key, fallback = null) {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return fallback;
    }
    const raw = localStorage.getItem(key);
    return raw !== null ? raw : fallback;
  } catch (err) {
    console.warn(`NutriCare Storage: Failed to read key "${key}":`, err);
    return fallback;
  }
}

export function safeSetItem(key, value) {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return false;
    }
    localStorage.setItem(key, String(value));
    return true;
  } catch (err) {
    console.error(`NutriCare Storage: Failed to write key "${key}":`, err);
    return false;
  }
}

export function safeRemoveItem(key) {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return false;
    }
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    console.warn(`NutriCare Storage: Failed to remove key "${key}":`, err);
    return false;
  }
}

export function safeReadJSON(key, fallback = null) {
  try {
    const raw = safeGetItem(key, null);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function safeWriteJSON(key, value) {
  try {
    return safeSetItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`NutriCare Storage: Failed to serialize key "${key}":`, err);
    return false;
  }
}

export function normalizeFoodEntries(entries, mealCategory, dateStr) {
  if (!Array.isArray(entries)) return [];
  return entries.map((entry) => ({
    id: String(entry.id || Date.now().toString() + Math.random().toString(36).slice(2, 7)),
    user_id: entry.user_id || null,
    food_id: String(entry.food_id || entry.foodId || 'unknown'),
    foodId: String(entry.food_id || entry.foodId || 'unknown'),
    name: String(entry.name || ''),
    meal_category: String(entry.meal_category || entry.meal || mealCategory),
    meal: String(entry.meal_category || entry.meal || mealCategory),
    grams: Number(entry.grams) || 0,
    calories: Number(entry.calories) || 0,
    logged_date: String(entry.logged_date || entry.date || dateStr),
    date: String(entry.logged_date || entry.date || dateStr),
    created_at: entry.created_at || new Date().toISOString(),
  }));
}

export function mergeMealEntries(existingEntries, newEntries) {
  const existingList = Array.isArray(existingEntries) ? [...existingEntries] : [];
  const existingIds = new Set(existingList.map((e) => String(e.id || '')));
  const normalizedNew = Array.isArray(newEntries) ? newEntries : [];

  normalizedNew.forEach((entry) => {
    const idStr = String(entry.id || '');
    if (!idStr || !existingIds.has(idStr)) {
      existingList.push(entry);
      if (idStr) existingIds.add(idStr);
    }
  });

  return existingList;
}

/**
 * Loads guest daily food log and history from localStorage with legacy migration
 * and midnight date rollover (preserving js/foodLog.js behavior).
 */
export function loadGuestFoodState() {
  const todayStr = getTodayDateString();
  let historyLogs = {};

  const savedHistoryRaw = safeGetItem(STORAGE_KEYS.FOOD_HISTORY, null);
  if (savedHistoryRaw) {
    try {
      const parsedHistory = JSON.parse(savedHistoryRaw);
      if (parsedHistory && typeof parsedHistory === 'object') {
        historyLogs = parsedHistory;
      }
    } catch (e) {
      console.error('NutriCare Food Log: Corrupted food history in storage. Creating backup.', e);
      safeSetItem(`${STORAGE_KEYS.FOOD_HISTORY}_corrupted_backup_${Date.now()}`, savedHistoryRaw);
    }
  }

  const savedDailyRaw = safeGetItem(STORAGE_KEYS.DAILY_FOOD_LOG, null);
  if (!savedDailyRaw) {
    const emptyDaily = createEmptyMealLog(todayStr);
    safeWriteJSON(STORAGE_KEYS.DAILY_FOOD_LOG, emptyDaily);
    return { dailyFoodLog: emptyDaily, foodHistoryLogs: historyLogs };
  }

  try {
    const parsedDaily = JSON.parse(savedDailyRaw);
    if (!parsedDaily || typeof parsedDaily !== 'object') {
      const emptyDaily = createEmptyMealLog(todayStr);
      safeWriteJSON(STORAGE_KEYS.DAILY_FOOD_LOG, emptyDaily);
      return { dailyFoodLog: emptyDaily, foodHistoryLogs: historyLogs };
    }

    const meals = ['breakfast', 'lunch', 'dinner', 'snacks'];

    // Legacy undated migration
    if (!parsedDaily.date) {
      const hasLegacyEntries = meals.some(
        (meal) => Array.isArray(parsedDaily[meal]) && parsedDaily[meal].length > 0
      );

      if (hasLegacyEntries) {
        if (!historyLogs.undated_legacy) {
          historyLogs.undated_legacy = createEmptyMealLog('undated_legacy');
        }
        meals.forEach((meal) => {
          const normalized = normalizeFoodEntries(parsedDaily[meal], meal, 'undated_legacy');
          historyLogs.undated_legacy[meal] = mergeMealEntries(
            historyLogs.undated_legacy[meal],
            normalized
          );
        });

        const historySaved = safeWriteJSON(STORAGE_KEYS.FOOD_HISTORY, historyLogs);
        if (!historySaved) {
          return { dailyFoodLog: parsedDaily, foodHistoryLogs: historyLogs };
        }
        safeSetItem(STORAGE_KEYS.FOOD_MIGRATION, 'true');
      }

      const emptyDaily = createEmptyMealLog(todayStr);
      safeWriteJSON(STORAGE_KEYS.DAILY_FOOD_LOG, emptyDaily);
      return { dailyFoodLog: emptyDaily, foodHistoryLogs: historyLogs };
    }

    // Same calendar day
    if (parsedDaily.date === todayStr) {
      const daily = {
        date: todayStr,
        breakfast: Array.isArray(parsedDaily.breakfast) ? parsedDaily.breakfast : [],
        lunch: Array.isArray(parsedDaily.lunch) ? parsedDaily.lunch : [],
        dinner: Array.isArray(parsedDaily.dinner) ? parsedDaily.dinner : [],
        snacks: Array.isArray(parsedDaily.snacks) ? parsedDaily.snacks : [],
      };
      return { dailyFoodLog: daily, foodHistoryLogs: historyLogs };
    }

    // Previous day rollover into history
    const prevDate = parsedDaily.date;
    const hasEntries = meals.some(
      (meal) => Array.isArray(parsedDaily[meal]) && parsedDaily[meal].length > 0
    );

    if (hasEntries) {
      if (!historyLogs[prevDate]) {
        historyLogs[prevDate] = createEmptyMealLog(prevDate);
      }
      meals.forEach((meal) => {
        const normalized = normalizeFoodEntries(parsedDaily[meal], meal, prevDate);
        historyLogs[prevDate][meal] = mergeMealEntries(historyLogs[prevDate][meal], normalized);
      });

      const historySaved = safeWriteJSON(STORAGE_KEYS.FOOD_HISTORY, historyLogs);
      if (!historySaved) {
        return { dailyFoodLog: parsedDaily, foodHistoryLogs: historyLogs };
      }
    }

    const rolledDaily = createEmptyMealLog(todayStr);
    safeWriteJSON(STORAGE_KEYS.DAILY_FOOD_LOG, rolledDaily);
    return { dailyFoodLog: rolledDaily, foodHistoryLogs: historyLogs };
  } catch (e) {
    console.error('Error parsing daily food log from storage:', e);
    safeSetItem(`${STORAGE_KEYS.DAILY_FOOD_LOG}_corrupted_backup_${Date.now()}`, savedDailyRaw);
    return { dailyFoodLog: createEmptyMealLog(todayStr), foodHistoryLogs: historyLogs };
  }
}

export function isValidWeightRecord(item) {
  return (
    Boolean(item) &&
    typeof item === 'object' &&
    typeof item.weight === 'number' &&
    !isNaN(item.weight) &&
    item.weight > 0 &&
    item.weight <= 500 &&
    Boolean(item.recorded_at) &&
    typeof item.recorded_at === 'string' &&
    item.recorded_at.trim().length > 0
  );
}

export function loadGuestWeightState() {
  const raw = safeGetItem(STORAGE_KEYS.WEIGHT_HISTORY, null);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidWeightRecord).map((item) => ({
      id: String(item.id || Date.now().toString() + Math.random().toString(36).slice(2, 7)),
      user_id: null,
      weight: Number(item.weight),
      recorded_at: String(item.recorded_at),
      created_at: item.created_at || new Date().toISOString(),
    }));
  } catch (e) {
    console.error('NutriCare Weight History: Corrupted guest records. Creating safety backup.', e);
    safeSetItem(`${STORAGE_KEYS.WEIGHT_HISTORY}_corrupted_backup_${Date.now()}`, raw);
    return [];
  }
}

const BMR_FORM_FIELDS = [
  'age',
  'gender',
  'height',
  'weight',
  'activityMultiplier',
  'goal',
  'targetWeight',
];

function readPositiveIntStorage(key) {
  const raw = safeGetItem(key, null);
  const parsed = parseInt(raw, 10);
  return !isNaN(parsed) && parsed > 0 ? parsed : 0;
}

/**
 * Resolves account-isolated localStorage keys for authenticated users while
 * preserving exact legacy Vanilla keys for Guest Mode.
 */
export function getDietTargetStorageKeys(userId) {
  if (userId) {
    return {
      bmr: `nutricare_diet_target_user_${userId}`,
      manual: `nutricare_diet_manual_target_user_${userId}`,
      source: `nutricare_diet_target_source_user_${userId}`,
    };
  }
  return {
    bmr: STORAGE_KEYS.DIET_TARGET_BMR,
    manual: STORAGE_KEYS.DIET_TARGET_MANUAL,
    source: STORAGE_KEYS.DIET_TARGET_SOURCE,
  };
}

export function loadScopedDietTargets(userId) {
  const keys = getDietTargetStorageKeys(userId);
  const bmrTarget = readPositiveIntStorage(keys.bmr);
  const manualTarget = readPositiveIntStorage(keys.manual);
  const savedSource = safeGetItem(keys.source, null);

  let targetSource = 'bmr';
  if (savedSource === 'manual' || savedSource === 'bmr') {
    targetSource = savedSource;
  } else if (manualTarget > 0 && bmrTarget <= 0) {
    targetSource = 'manual';
  }

  return { bmrTarget, manualTarget, targetSource };
}

export function getBmrFormStorageKey(userId) {
  return userId ? `nutricare_bmr_form_user_${userId}` : 'nutricare_bmr_form_guest';
}

export function loadScopedBmrFormState(userId) {
  const parsed = safeReadJSON(getBmrFormStorageKey(userId), null);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null;
  }

  const normalized = {};
  let hasAnyField = false;
  BMR_FORM_FIELDS.forEach((field) => {
    if (parsed[field] !== undefined && parsed[field] !== null) {
      normalized[field] = String(parsed[field]);
      hasAnyField = true;
    }
  });

  return hasAnyField ? normalized : null;
}

export function saveScopedBmrFormState(userId, nextState) {
  const key = getBmrFormStorageKey(userId);
  if (!nextState || typeof nextState !== 'object') {
    return safeRemoveItem(key);
  }

  const clean = {};
  let hasAnyField = false;
  BMR_FORM_FIELDS.forEach((field) => {
    if (nextState[field] !== undefined && nextState[field] !== null) {
      clean[field] = String(nextState[field]);
      hasAnyField = true;
    }
  });

  if (!hasAnyField) {
    return safeRemoveItem(key);
  }
  return safeWriteJSON(key, clean);
}

export const PANTRY_TTL_MS = 24 * 60 * 60 * 1000;

/**
 * Resolves account-isolated pantry storage keys for authenticated users while
 * preserving exact legacy Vanilla key `nutritrack_diet_pantry` for Guest Mode.
 */
export function getPantryStorageKey(userId) {
  return userId ? `nutricare_diet_pantry_user_${userId}` : STORAGE_KEYS.DIET_PANTRY;
}

export function getPantryCycleStartStorageKey(userId) {
  return userId
    ? `nutricare_diet_pantry_started_at_user_${userId}`
    : 'nutricare_diet_pantry_started_at_guest';
}

export function loadScopedPantryState(userId) {
  const saved = safeReadJSON(getPantryStorageKey(userId), []);
  if (!Array.isArray(saved)) return [];
  return saved
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.foodId === 'string' &&
        item.foodId.trim().length > 0 &&
        Number.isFinite(Number(item.availableGrams)) &&
        Number(item.availableGrams) > 0
    )
    .map((item) => ({
      foodId: item.foodId,
      availableGrams: Number(item.availableGrams),
    }));
}

export function saveScopedPantryState(userId, pantryList) {
  const safeList = Array.isArray(pantryList) ? pantryList : [];
  return safeWriteJSON(getPantryStorageKey(userId), safeList);
}

export function readPantryCycleTimestamp(userId) {
  const raw = safeGetItem(getPantryCycleStartStorageKey(userId), null);
  if (raw === null || raw === '') return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : null;
}

export function writePantryCycleTimestamp(userId, startedAtMs) {
  const key = getPantryCycleStartStorageKey(userId);
  if (startedAtMs === null || startedAtMs === undefined) {
    return safeRemoveItem(key);
  }
  const num = Number(startedAtMs);
  if (!Number.isFinite(num) || num <= 0) {
    return safeRemoveItem(key);
  }
  return safeSetItem(key, String(Math.floor(num)));
}

export function isPantryCycleExpired(startedAtMs, nowMs = Date.now(), ttlMs = PANTRY_TTL_MS) {
  if (!Number.isFinite(startedAtMs) || startedAtMs <= 0) return false;
  return nowMs - startedAtMs >= ttlMs;
}

/**
 * Reconciles a user's/guest's pantry with its persisted 24-hour cycle timestamp:
 * - Empty pantry clears any leftover timestamp (no countdown until food is added).
 * - Expired cycle (>= 24h) clears ONLY that user's pantry and timestamp.
 * - Pre-existing populated pantry missing a timestamp starts one cycle without deleting foods.
 */
export function reconcileScopedPantryState(
  userId,
  nowMs = Date.now(),
  ttlMs = PANTRY_TTL_MS
) {
  const items = loadScopedPantryState(userId);
  const startedAt = readPantryCycleTimestamp(userId);

  if (items.length === 0) {
    if (startedAt !== null) {
      writePantryCycleTimestamp(userId, null);
    }
    return { pantry: [], startedAt: null, expired: false };
  }

  if (startedAt !== null && isPantryCycleExpired(startedAt, nowMs, ttlMs)) {
    saveScopedPantryState(userId, []);
    writePantryCycleTimestamp(userId, null);
    return { pantry: [], startedAt: null, expired: true };
  }

  if (startedAt === null) {
    const initialStart = Math.floor(nowMs);
    writePantryCycleTimestamp(userId, initialStart);
    return { pantry: items, startedAt: initialStart, expired: false };
  }

  return { pantry: items, startedAt, expired: false };
}

/**
 * Applies a pantry update while enforcing the 24-hour cycle rules:
 * - Checks expiration first so stale expired items are cleared before applying a new addition.
 * - Starts the 24h timestamp only when transitioning from empty/unset to non-empty.
 * - Preserves the existing timestamp when adding, editing, or removing items while non-empty.
 * - Clears the timestamp when the pantry becomes empty.
 */
export function applyScopedPantryUpdate(
  userId,
  updater,
  nowMs = Date.now(),
  ttlMs = PANTRY_TTL_MS
) {
  const reconciled = reconcileScopedPantryState(userId, nowMs, ttlMs);
  const baseList = reconciled.pantry;
  let activeStartedAt = reconciled.startedAt;

  const nextRaw = typeof updater === 'function' ? updater(baseList) : updater;
  const nextList = (Array.isArray(nextRaw) ? nextRaw : [])
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.foodId === 'string' &&
        item.foodId.trim().length > 0 &&
        Number.isFinite(Number(item.availableGrams)) &&
        Number(item.availableGrams) > 0
    )
    .map((item) => ({
      foodId: item.foodId,
      availableGrams: Number(item.availableGrams),
    }));

  if (nextList.length === 0) {
    activeStartedAt = null;
    saveScopedPantryState(userId, []);
    writePantryCycleTimestamp(userId, null);
  } else {
    if (activeStartedAt === null) {
      activeStartedAt = Math.floor(nowMs);
      writePantryCycleTimestamp(userId, activeStartedAt);
    }
    saveScopedPantryState(userId, nextList);
  }

  return {
    pantry: nextList,
    startedAt: activeStartedAt,
    expiredBeforeUpdate: reconciled.expired,
  };
}
