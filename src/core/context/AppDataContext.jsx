import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { getSupabaseClient } from '../lib/supabaseClient.js';
import { useAuth } from './AuthContext.jsx';
import {
  PANTRY_TTL_MS,
  STORAGE_KEYS,
  applyScopedPantryUpdate,
  createEmptyMealLog,
  getBangladeshDate,
  getDietTargetStorageKeys,
  getPantryCycleStartStorageKey,
  getPantryStorageKey,
  getTodayDateString,
  isValidWeightRecord,
  loadGuestFoodState,
  loadGuestWeightState,
  loadScopedBmrFormState,
  loadScopedDietTargets,
  reconcileScopedPantryState,
  saveScopedBmrFormState,
  safeReadJSON,
  safeRemoveItem,
  safeSetItem,
  safeWriteJSON,
} from '../utils/storage.js';
import { sortWeightsAscending } from '../utils/weightSort.js';

const AppDataContext = createContext({});

function isAuthRpcError(error, status) {
  if (status === 401 || error?.status === 401 || error?.code === 'PGRST301') {
    return true;
  }
  const msg = String(error?.message || '');
  return /jwt|token.*expired|invalid.*jwt|unauthorized|not authenticated/i.test(msg);
}

function buildBmrSyncStatusMessage(source, syncResult) {
  const label = source === 'goal' ? 'goal' : 'BMR';
  const titleLabel = source === 'goal' ? 'Goal' : 'BMR';

  if (syncResult?.success) {
    return { type: 'success', text: `${titleLabel} calculation saved to cloud.` };
  }

  if (syncResult?.skipped) {
    switch (syncResult.reason) {
      case 'duplicate':
        return {
          type: 'info',
          text: `This identical ${label} calculation is already saved in cloud.`,
        };
      case 'guest':
        return {
          type: 'info',
          text: 'Calculation complete (Guest mode — stored locally only, not synced to cloud).',
        };
      case 'minor':
        return {
          type: 'info',
          text: 'Calculation complete (Cloud logging is skipped for ages under 18).',
        };
      case 'client_unavailable':
        return {
          type: 'warning',
          text: 'Calculation complete. Cloud sync skipped (Supabase client unavailable).',
        };
      case 'invalid_input':
        return {
          type: 'info',
          text: 'Cloud sync skipped due to invalid numeric input.',
        };
      default:
        return null;
    }
  }

  if (syncResult?.reason === 'auth_error') {
    return {
      type: 'warning',
      text: 'Calculation complete. Cloud sync failed: authentication session expired or invalid. Please sign in again.',
    };
  }
  if (syncResult?.reason === 'exception') {
    return {
      type: 'warning',
      text: 'Calculation complete. Cloud sync failed due to a network error. Your local result is preserved.',
    };
  }
  return {
    type: 'warning',
    text: 'Calculation complete. Cloud sync failed due to a server error. Your local result is preserved.',
  };
}

function mapSupabaseFoodRow(row) {
  if (!row) return null;
  const rawDate = row.log_date ? String(row.log_date) : '';
  const dateStr = rawDate.includes('T') ? rawDate.split('T')[0] : rawDate;
  const meal = (row.meal_type || 'snacks').toLowerCase();

  return {
    id: String(row.id),
    user_id: row.user_id,
    food_id: String(row.food_id || ''),
    foodId: String(row.food_id || ''),
    name: String(row.food_name || ''),
    meal_category: meal,
    meal,
    grams: Number(row.grams) || 0,
    calories: Number(row.calories) || 0,
    logged_date: dateStr,
    date: dateStr,
    created_at: row.created_at || new Date().toISOString(),
  };
}

function partitionSupabaseFoodRows(rows, todayStr) {
  const nextDaily = createEmptyMealLog(todayStr);
  const nextHistory = {};

  rows.forEach((row) => {
    const entry = mapSupabaseFoodRow(row);
    if (!entry) return;
    const meal = ['breakfast', 'lunch', 'dinner', 'snacks'].includes(entry.meal_category)
      ? entry.meal_category
      : 'snacks';
    const entryDate = entry.logged_date;

    if (entryDate === todayStr) {
      nextDaily[meal].push(entry);
    } else if (entryDate && entryDate.trim().length > 0) {
      if (!nextHistory[entryDate]) {
        nextHistory[entryDate] = createEmptyMealLog(entryDate);
      }
      nextHistory[entryDate][meal].push(entry);
    } else {
      if (!nextHistory.undated_legacy) {
        nextHistory.undated_legacy = createEmptyMealLog('undated_legacy');
      }
      nextHistory.undated_legacy[meal].push(entry);
    }
  });

  return { nextDaily, nextHistory };
}

function normalizeWeightRow(item) {
  if (!item) return null;
  let recDate = '';
  if (typeof item.recorded_at === 'string') {
    recDate = item.recorded_at.includes('T')
      ? item.recorded_at.split('T')[0]
      : item.recorded_at.trim();
  } else if (item.recorded_at) {
    recDate = String(item.recorded_at);
  }
  return {
    id: String(item.id),
    user_id: item.user_id || null,
    weight: Number(item.weight),
    recorded_at: recDate,
    created_at: item.created_at || new Date().toISOString(),
  };
}

/**
 * AppDataProvider — Synchronizes profiles, food_logs, weight_logs,
 * calculator_history (RPC), user_diet_plans, and Guest localStorage state.
 */
export function AppDataProvider({ children }) {
  const { authSession, isInitializing } = useAuth();
  const activeUserId = authSession?.id || null;
  const client = getSupabaseClient();

  // --- Profile state (public.profiles) ---
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState(null);

  // --- Food Log & History state (public.food_logs) ---
  const [dailyFoodLog, setDailyFoodLog] = useState(() => createEmptyMealLog(getTodayDateString()));
  const [foodHistoryLogs, setFoodHistoryLogs] = useState({});
  const [foodLogLoading, setFoodLogLoading] = useState(false);
  const [foodLogSaving, setFoodLogSaving] = useState(false);
  const [foodLogError, setFoodLogError] = useState(null);

  // --- Weight History state (public.weight_logs) ---
  const [weightHistory, setWeightHistory] = useState([]);
  const [weightLoading, setWeightLoading] = useState(false);
  const [weightSaving, setWeightSaving] = useState(false);
  const [weightError, setWeightError] = useState(null);

  // --- BMR RPC & Calculator State (public.calculator_history via calculate_and_log_bmr) ---
  const [lastBmrRecord, setLastBmrRecord] = useState(null);
  const [bmrLogging, setBmrLogging] = useState(false);
  const [bmrSyncNotice, setBmrSyncNotice] = useState(null);
  const [bmrFormInputs, setBmrFormInputs] = useState(() => loadScopedBmrFormState(null));
  const bmrFormInputsRef = useRef(bmrFormInputs);
  const [bmrCalculationState, setBmrCalculationState] = useState(null);
  const lastLoggedBmrKeyRef = useRef(null);
  const bmrQueueRef = useRef(Promise.resolve());
  const bmrPendingCountRef = useRef(0);

  // --- Diet Planner & Pantry state (public.user_diet_plans + scoped localStorage) ---
  const initialPantry = useMemo(() => reconcileScopedPantryState(null), []);
  const [pantryFoods, setPantryFoods] = useState(initialPantry.pantry);
  const [pantryCycleStartedAt, setPantryCycleStartedAt] = useState(initialPantry.startedAt);
  const pantryFoodsRef = useRef(pantryFoods);
  const initialTargets = useMemo(() => loadScopedDietTargets(null), []);
  const [bmrTarget, setBmrTarget] = useState(initialTargets.bmrTarget);
  const [manualTarget, setManualTarget] = useState(initialTargets.manualTarget);
  const [targetSource, setTargetSource] = useState(initialTargets.targetSource);
  const [todayDietPlan, setTodayDietPlan] = useState(null);
  const [dietPlanLoading, setDietPlanLoading] = useState(false);
  const [dietPlanSaving, setDietPlanSaving] = useState(false);
  const [dietPlanError, setDietPlanError] = useState(null);
  const isDietPlanSavingRef = useRef(false);

  // Sequence guard to prevent stale cross-user updates
  const sessionSeqRef = useRef(0);

  const loadAllForSession = useCallback(
    async (userId) => {
      const seq = ++sessionSeqRef.current;

      // Clear in-memory authenticated caches before loading next user/guest state
      setProfile(null);
      setProfileError(null);
      setDailyFoodLog(createEmptyMealLog(getTodayDateString()));
      setFoodHistoryLogs({});
      setFoodLogError(null);
      setWeightHistory([]);
      setWeightError(null);
      setTodayDietPlan(null);
      setDietPlanError(null);
      isDietPlanSavingRef.current = false;
      lastLoggedBmrKeyRef.current = null;
      setLastBmrRecord(null);
      setBmrSyncNotice(null);
      setBmrCalculationState(null);
      const scopedForm = loadScopedBmrFormState(userId);
      bmrFormInputsRef.current = scopedForm;
      setBmrFormInputs(scopedForm);

      const scopedPantry = reconcileScopedPantryState(userId);
      pantryFoodsRef.current = scopedPantry.pantry;
      setPantryFoods(scopedPantry.pantry);
      setPantryCycleStartedAt(scopedPantry.startedAt);

      const scopedTargets = loadScopedDietTargets(userId);
      setBmrTarget(scopedTargets.bmrTarget);
      setManualTarget(scopedTargets.manualTarget);
      setTargetSource(scopedTargets.targetSource);

      if (userId && client) {
        setProfileLoading(true);
        setFoodLogLoading(true);
        setWeightLoading(true);
        setDietPlanLoading(true);

        const todayStr = getTodayDateString();
        const bdTodayStr = getBangladeshDate();

        await Promise.all([
          // 1. public.profiles
          (async () => {
            try {
              const { data, error } = await client
                .from('profiles')
                .select('name, age, gender, height, weight')
                .eq('id', userId)
                .maybeSingle();

              if (seq !== sessionSeqRef.current) return;
              if (error) {
                console.error('NutriCare Profile load error:', error);
                setProfileError(error.message || 'Failed to load profile.');
                setProfile(null);
              } else if (data) {
                setProfile({
                  name: data.name || '',
                  age: data.age !== null && data.age !== undefined ? Number(data.age) : null,
                  gender: data.gender || '',
                  height:
                    data.height !== null && data.height !== undefined ? Number(data.height) : null,
                  weight:
                    data.weight !== null && data.weight !== undefined ? Number(data.weight) : null,
                });
              } else {
                setProfile(null);
              }
            } catch (err) {
              if (seq === sessionSeqRef.current) {
                console.error('NutriCare Profile load exception:', err);
                setProfileError('Failed to load profile.');
                setProfile(null);
              }
            } finally {
              if (seq === sessionSeqRef.current) setProfileLoading(false);
            }
          })(),

          // 2. public.food_logs
          (async () => {
            try {
              const { data, error } = await client
                .from('food_logs')
                .select(
                  'id, user_id, log_date, meal_type, food_id, food_name, grams, calories, created_at'
                )
                .eq('user_id', userId)
                .order('created_at', { ascending: true });

              if (seq !== sessionSeqRef.current) return;
              if (error) {
                console.error('NutriCare Food Log load error:', error);
                setFoodLogError(error.message || 'Failed to load food logs.');
              } else if (Array.isArray(data)) {
                const { nextDaily, nextHistory } = partitionSupabaseFoodRows(data, todayStr);
                setDailyFoodLog(nextDaily);
                setFoodHistoryLogs(nextHistory);
              }
            } catch (err) {
              if (seq === sessionSeqRef.current) {
                console.error('NutriCare Food Log load exception:', err);
                setFoodLogError('Failed to load food logs.');
              }
            } finally {
              if (seq === sessionSeqRef.current) setFoodLogLoading(false);
            }
          })(),

          // 3. public.weight_logs
          (async () => {
            try {
              const { data, error } = await client
                .from('weight_logs')
                .select('id, user_id, weight, recorded_at, created_at')
                .eq('user_id', userId)
                .order('recorded_at', { ascending: true })
                .order('created_at', { ascending: true });

              if (seq !== sessionSeqRef.current) return;
              if (error) {
                console.error('NutriCare Weight History load error:', error);
                setWeightError(error.message || 'Failed to load weight records from cloud.');
                setWeightHistory([]);
              } else if (Array.isArray(data)) {
                setWeightHistory(data.map(normalizeWeightRow).filter(isValidWeightRecord));
              }
            } catch (err) {
              if (seq === sessionSeqRef.current) {
                console.error('NutriCare Weight History load exception:', err);
                setWeightError('Failed to load weight records from cloud.');
              }
            } finally {
              if (seq === sessionSeqRef.current) setWeightLoading(false);
            }
          })(),

          // 4. public.user_diet_plans
          (async () => {
            try {
              const { data, error } = await client
                .from('user_diet_plans')
                .select('*')
                .eq('user_id', userId)
                .eq('plan_date', bdTodayStr)
                .maybeSingle();

              if (seq !== sessionSeqRef.current) return;
              if (error) {
                console.warn('NutriCare Diet Planner load error:', error);
                setDietPlanError(error.message || 'Failed to load diet plan.');
              } else if (data && data.plan_data) {
                setTodayDietPlan(data);
                if (
                  scopedTargets.bmrTarget <= 0 &&
                  data.plan_data.targetSource === 'bmr' &&
                  Number(data.target_calories) > 0
                ) {
                  const recovered = Math.round(Number(data.target_calories));
                  const keys = getDietTargetStorageKeys(userId);
                  safeSetItem(keys.bmr, String(recovered));
                  setBmrTarget(recovered);
                }
              } else {
                setTodayDietPlan(null);
              }
            } catch (err) {
              if (seq === sessionSeqRef.current) {
                console.warn('NutriCare Diet Planner load exception:', err);
              }
            } finally {
              if (seq === sessionSeqRef.current) setDietPlanLoading(false);
            }
          })(),
        ]);
      } else {
        // --- Guest Mode Fallback (localStorage only, zero Supabase calls) ---
        const guestProfile =
          safeReadJSON(STORAGE_KEYS.GUEST_PROFILE) ||
          safeReadJSON(STORAGE_KEYS.LEGACY_GUEST_PROFILE);

        if (guestProfile && typeof guestProfile === 'object') {
          setProfile({
            name: guestProfile.name || '',
            age:
              guestProfile.age !== null && guestProfile.age !== undefined
                ? Number(guestProfile.age)
                : null,
            gender: guestProfile.gender || '',
            height:
              guestProfile.height !== null && guestProfile.height !== undefined
                ? Number(guestProfile.height)
                : null,
            weight:
              guestProfile.weight !== null && guestProfile.weight !== undefined
                ? Number(guestProfile.weight)
                : null,
          });
        }

        const { dailyFoodLog: guestDaily, foodHistoryLogs: guestHist } = loadGuestFoodState();
        setDailyFoodLog(guestDaily);
        setFoodHistoryLogs(guestHist);
        setWeightHistory(loadGuestWeightState());

        const guestPlan = safeReadJSON(STORAGE_KEYS.GUEST_DIET_PLAN);
        if (guestPlan && guestPlan.plan_date === getBangladeshDate()) {
          setTodayDietPlan(guestPlan);
        } else {
          setTodayDietPlan(null);
        }

        setProfileLoading(false);
        setFoodLogLoading(false);
        setWeightLoading(false);
        setDietPlanLoading(false);
      }
    },
    [client]
  );

  useEffect(() => {
    if (!isInitializing) {
      loadAllForSession(activeUserId);
    }
  }, [activeUserId, isInitializing, loadAllForSession]);

  // Focused Food Log refresh & midnight rollover (preserves Profile, Weight, and Diet Plan state)
  const refreshFoodLog = useCallback(async () => {
    const seq = sessionSeqRef.current;
    const todayStr = getTodayDateString();
    setFoodLogError(null);

    if (activeUserId && client) {
      setFoodLogLoading(true);
      try {
        const { data, error } = await client
          .from('food_logs')
          .select(
            'id, user_id, log_date, meal_type, food_id, food_name, grams, calories, created_at'
          )
          .eq('user_id', activeUserId)
          .order('created_at', { ascending: true });

        if (seq !== sessionSeqRef.current) return;
        if (error) {
          console.error('NutriCare Food Log refresh error:', error);
          setFoodLogError(error.message || 'Failed to load food logs.');
        } else if (Array.isArray(data)) {
          const { nextDaily, nextHistory } = partitionSupabaseFoodRows(data, todayStr);
          setDailyFoodLog(nextDaily);
          setFoodHistoryLogs(nextHistory);
        }
      } catch (err) {
        if (seq === sessionSeqRef.current) {
          console.error('NutriCare Food Log refresh exception:', err);
          setFoodLogError('Failed to load food logs.');
        }
      } finally {
        if (seq === sessionSeqRef.current) setFoodLogLoading(false);
      }
      return;
    }

    const { dailyFoodLog: guestDaily, foodHistoryLogs: guestHist } = loadGuestFoodState();
    if (seq !== sessionSeqRef.current) return;
    setDailyFoodLog(guestDaily);
    setFoodHistoryLogs(guestHist);
    setFoodLogLoading(false);
  }, [activeUserId, client]);

  // Focused Diet Plan refresh & Asia/Dhaka date rollover check
  const refreshDietPlan = useCallback(async () => {
    const seq = sessionSeqRef.current;
    const bdTodayStr = getBangladeshDate();
    setDietPlanError(null);

    if (activeUserId && client) {
      setDietPlanLoading(true);
      try {
        const { data, error } = await client
          .from('user_diet_plans')
          .select('*')
          .eq('user_id', activeUserId)
          .eq('plan_date', bdTodayStr)
          .maybeSingle();

        if (seq !== sessionSeqRef.current) return;
        if (error) {
          console.warn('NutriCare Diet Planner refresh error:', error);
          setDietPlanError(error.message || 'Failed to load diet plan.');
        } else if (data && data.plan_data) {
          setTodayDietPlan(data);
        } else {
          setTodayDietPlan(null);
        }
      } catch (err) {
        if (seq === sessionSeqRef.current) {
          console.warn('NutriCare Diet Planner refresh exception:', err);
        }
      } finally {
        if (seq === sessionSeqRef.current) setDietPlanLoading(false);
      }
      return;
    }

    const guestPlan = safeReadJSON(STORAGE_KEYS.GUEST_DIET_PLAN);
    if (seq !== sessionSeqRef.current) return;
    if (guestPlan && guestPlan.plan_date === bdTodayStr) {
      setTodayDietPlan(guestPlan);
    } else {
      setTodayDietPlan(null);
    }
    setDietPlanLoading(false);
  }, [activeUserId, client]);

  // --- Profile Save ---
  const saveProfile = useCallback(
    async ({ name, age, gender, height, weight }) => {
      setProfileError(null);
      const cleanName = String(name || '').trim();
      const parsedAge = parseInt(age, 10);
      const parsedHeight = parseFloat(height);
      const parsedWeight = parseFloat(weight);

      if (!cleanName) return { success: false, error: 'Please enter your full name.' };
      if (cleanName.length > 100)
        return { success: false, error: 'Name cannot exceed 100 characters.' };
      if (isNaN(parsedAge) || parsedAge < 1 || parsedAge > 120) {
        return { success: false, error: 'Please enter a realistic age between 1 and 120.' };
      }
      if (!['male', 'female', 'prefer_not_to_say', 'other'].includes(gender)) {
        return { success: false, error: 'Please select a valid gender option.' };
      }
      if (isNaN(parsedHeight) || parsedHeight <= 0 || parsedHeight > 300) {
        return { success: false, error: 'Please enter a valid height between 1 and 300 cm.' };
      }
      if (isNaN(parsedWeight) || parsedWeight <= 0 || parsedWeight > 500) {
        return { success: false, error: 'Please enter a valid weight between 1 and 500 kg.' };
      }

      const startSeq = sessionSeqRef.current;
      setProfileSaving(true);
      try {
        const nextProfile = {
          name: cleanName,
          age: parsedAge,
          gender,
          height: parsedHeight,
          weight: parsedWeight,
        };

        if (activeUserId) {
          if (!client) {
            return { success: false, error: 'Supabase client is not available. Please try again.' };
          }
          const { error } = await client.from('profiles').upsert(
            {
              id: activeUserId,
              ...nextProfile,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'id' }
          );

          if (sessionSeqRef.current !== startSeq) {
            return error
              ? { success: false, error: error.message || 'Failed to save profile. Please try again.' }
              : { success: true, mode: 'cloud', profile: nextProfile };
          }

          if (error) {
            const msg = error.message || 'Failed to save profile. Please try again.';
            setProfileError(msg);
            return { success: false, error: msg };
          }

          setProfile(nextProfile);
          return { success: true, mode: 'cloud', profile: nextProfile };
        }

        safeWriteJSON(STORAGE_KEYS.GUEST_PROFILE, {
          ...nextProfile,
          updated_at: new Date().toISOString(),
        });
        setProfile(nextProfile);
        return { success: true, mode: 'guest', profile: nextProfile };
      } catch (err) {
        const msg = 'An unexpected error occurred while saving. Please try again.';
        if (sessionSeqRef.current === startSeq) {
          setProfileError(msg);
        }
        return { success: false, error: err?.message || msg };
      } finally {
        setProfileSaving(false);
      }
    },
    [activeUserId, client]
  );

  // --- Food Log Add / Remove ---
  const addFoodEntry = useCallback(
    async ({ mealType, food, grams }) => {
      const parsedGrams = parseFloat(grams);
      if (!food || !food.id) {
        return { success: false, error: 'Please select a food from the suggestions list.' };
      }
      if (isNaN(parsedGrams) || parsedGrams <= 0) {
        return {
          success: false,
          error: 'Please enter a valid amount in grams (must be greater than 0).',
        };
      }

      const startSeq = sessionSeqRef.current;
      const roundedCalories = Math.round((food.caloriesPer100g * parsedGrams) / 100);
      const todayStr = getTodayDateString();
      setFoodLogSaving(true);
      setFoodLogError(null);

      try {
        if (activeUserId) {
          if (!client) {
            return { success: false, error: 'Supabase client is not available. Please try again.' };
          }
          const payload = {
            user_id: activeUserId,
            food_id: food.id,
            food_name: food.name,
            meal_type: mealType,
            grams: parsedGrams,
            calories: roundedCalories,
            log_date: todayStr,
          };

          const { data, error } = await client
            .from('food_logs')
            .insert([payload])
            .select(
              'id, user_id, log_date, meal_type, food_id, food_name, grams, calories, created_at'
            );

          if (sessionSeqRef.current !== startSeq) {
            return error
              ? { success: false, error: error.message || 'Failed to save food entry to cloud.' }
              : { success: true };
          }

          if (error) {
            const msg = error.message || 'Failed to save food entry to cloud.';
            setFoodLogError(msg);
            return { success: false, error: msg };
          }

          if (Array.isArray(data) && data.length > 0) {
            const newEntry = mapSupabaseFoodRow(data[0]);
            if (dailyFoodLog?.date && dailyFoodLog.date !== todayStr) {
              const staleDate = dailyFoodLog.date;
              const hasStale = ['breakfast', 'lunch', 'dinner', 'snacks'].some(
                (m) => Array.isArray(dailyFoodLog[m]) && dailyFoodLog[m].length > 0
              );
              if (hasStale) {
                setFoodHistoryLogs((prevHist) => ({
                  ...prevHist,
                  [staleDate]: prevHist[staleDate] || dailyFoodLog,
                }));
              }
            }
            setDailyFoodLog((prev) => {
              const base = prev?.date === todayStr ? prev : createEmptyMealLog(todayStr);
              return {
                ...base,
                date: todayStr,
                [mealType]: [...(base[mealType] || []), newEntry],
              };
            });
          } else {
            await loadAllForSession(activeUserId);
          }
          return { success: true };
        }

        // Guest Mode: ensure stale day rolls into history before appending new today entry
        const rolled = dailyFoodLog?.date !== todayStr ? loadGuestFoodState() : null;
        if (rolled) {
          setFoodHistoryLogs(rolled.foodHistoryLogs);
        }

        const newEntry = {
          id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
          user_id: null,
          food_id: food.id,
          foodId: food.id,
          name: food.name,
          meal_category: mealType,
          meal: mealType,
          grams: parsedGrams,
          calories: roundedCalories,
          logged_date: todayStr,
          date: todayStr,
          created_at: new Date().toISOString(),
        };

        setDailyFoodLog((prev) => {
          const base = rolled
            ? rolled.dailyFoodLog
            : prev?.date === todayStr
            ? prev
            : createEmptyMealLog(todayStr);
          const next = {
            ...base,
            date: todayStr,
            [mealType]: [...(base[mealType] || []), newEntry],
          };
          safeWriteJSON(STORAGE_KEYS.DAILY_FOOD_LOG, next);
          return next;
        });
        return { success: true };
      } catch (err) {
        const msg = 'An unexpected error occurred while adding food.';
        if (sessionSeqRef.current === startSeq) {
          setFoodLogError(msg);
        }
        return { success: false, error: err?.message || msg };
      } finally {
        setFoodLogSaving(false);
      }
    },
    [activeUserId, client, dailyFoodLog, loadAllForSession]
  );

  const removeFoodEntry = useCallback(
    async (mealType, entryId) => {
      const startSeq = sessionSeqRef.current;
      setFoodLogError(null);

      if (activeUserId) {
        if (!client) {
          return { success: false, error: 'Supabase client is not available. Please try again.' };
        }
        try {
          const { error } = await client
            .from('food_logs')
            .delete()
            .eq('id', entryId)
            .eq('user_id', activeUserId);

          if (sessionSeqRef.current !== startSeq) {
            return error
              ? { success: false, error: error.message || 'Failed to remove food entry from cloud.' }
              : { success: true };
          }

          if (error) {
            const msg = error.message || 'Failed to remove food entry from cloud.';
            setFoodLogError(msg);
            return { success: false, error: msg };
          }

          setDailyFoodLog((prev) => ({
            ...prev,
            [mealType]: (prev[mealType] || []).filter((e) => e.id !== entryId),
          }));
          setFoodHistoryLogs((prev) => {
            const next = { ...prev };
            Object.keys(next).forEach((dateKey) => {
              if (next[dateKey]?.[mealType]) {
                next[dateKey] = {
                  ...next[dateKey],
                  [mealType]: next[dateKey][mealType].filter((e) => e.id !== entryId),
                };
              }
            });
            return next;
          });
          return { success: true };
        } catch (err) {
          return { success: false, error: err?.message || 'Unexpected error while deleting.' };
        }
      }

      setDailyFoodLog((prev) => {
        const next = {
          ...prev,
          [mealType]: (prev[mealType] || []).filter((e) => e.id !== entryId),
        };
        safeWriteJSON(STORAGE_KEYS.DAILY_FOOD_LOG, next);
        return next;
      });
      return { success: true };
    },
    [activeUserId, client]
  );

  // --- Weight History Add / Update / Delete ---
  const saveWeightEntry = useCallback(
    async ({ id = null, weight, recordedAt }) => {
      const parsedWeight = parseFloat(weight);
      if (!parsedWeight || isNaN(parsedWeight)) {
        return { success: false, error: 'Please enter a valid weight.' };
      }
      if (parsedWeight <= 0) return { success: false, error: 'Weight must be greater than 0.' };
      if (parsedWeight > 500) {
        return { success: false, error: 'Please enter a realistic weight (max 500 kg).' };
      }
      if (!recordedAt) return { success: false, error: 'Please select a date.' };

      const startSeq = sessionSeqRef.current;
      setWeightSaving(true);
      setWeightError(null);

      try {
        if (activeUserId) {
          if (!client) {
            return { success: false, error: 'Supabase client is not available. Please try again.' };
          }

          if (id) {
            const { error } = await client
              .from('weight_logs')
              .update({ weight: parsedWeight, recorded_at: recordedAt })
              .eq('id', id)
              .eq('user_id', activeUserId);

            if (sessionSeqRef.current !== startSeq) {
              return error
                ? { success: false, error: error.message || 'Failed to update weight record in cloud.' }
                : { success: true };
            }

            if (error) {
              const msg = error.message || 'Failed to update weight record in cloud.';
              setWeightError(msg);
              return { success: false, error: msg };
            }

            setWeightHistory((prev) =>
              prev.map((r) =>
                r.id === id ? { ...r, weight: parsedWeight, recorded_at: recordedAt } : r
              )
            );
            return { success: true };
          }

          const { data, error } = await client
            .from('weight_logs')
            .insert([{ user_id: activeUserId, weight: parsedWeight, recorded_at: recordedAt }])
            .select('id, user_id, weight, recorded_at, created_at');

          if (sessionSeqRef.current !== startSeq) {
            return error
              ? { success: false, error: error.message || 'Failed to save weight record to cloud.' }
              : { success: true };
          }

          if (error) {
            const msg = error.message || 'Failed to save weight record to cloud.';
            setWeightError(msg);
            return { success: false, error: msg };
          }

          if (Array.isArray(data) && data.length > 0) {
            const normalized = normalizeWeightRow(data[0]);
            if (isValidWeightRecord(normalized)) {
              setWeightHistory((prev) => [...prev, normalized]);
            }
          } else {
            await loadAllForSession(activeUserId);
          }
          return { success: true };
        }

        // Guest localStorage
        setWeightHistory((prev) => {
          let next;
          if (id) {
            next = prev.map((r) =>
              r.id === id
                ? {
                    ...r,
                    weight: parsedWeight,
                    recorded_at: recordedAt,
                    updated_at: new Date().toISOString(),
                  }
                : r
            );
          } else {
            next = [
              ...prev,
              {
                id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
                user_id: null,
                weight: parsedWeight,
                recorded_at: recordedAt,
                created_at: new Date().toISOString(),
              },
            ];
          }
          safeWriteJSON(STORAGE_KEYS.WEIGHT_HISTORY, next);
          return next;
        });
        return { success: true };
      } catch (err) {
        const msg = 'An unexpected error occurred while saving. Please try again.';
        if (sessionSeqRef.current === startSeq) {
          setWeightError(msg);
        }
        return { success: false, error: err?.message || msg };
      } finally {
        setWeightSaving(false);
      }
    },
    [activeUserId, client, loadAllForSession]
  );

  const deleteWeightEntry = useCallback(
    async (id) => {
      const startSeq = sessionSeqRef.current;
      setWeightError(null);
      if (activeUserId) {
        if (!client) {
          return { success: false, error: 'Supabase client is not available. Please try again.' };
        }
        try {
          const { error } = await client
            .from('weight_logs')
            .delete()
            .eq('id', id)
            .eq('user_id', activeUserId);

          if (sessionSeqRef.current !== startSeq) {
            return error
              ? { success: false, error: error.message || 'Failed to delete weight record from cloud.' }
              : { success: true };
          }

          if (error) {
            const msg = error.message || 'Failed to delete weight record from cloud.';
            setWeightError(msg);
            return { success: false, error: msg };
          }
          setWeightHistory((prev) => prev.filter((r) => r.id !== id));
          return { success: true };
        } catch (err) {
          const msg = 'An unexpected error occurred while deleting. Please try again.';
          if (sessionSeqRef.current === startSeq) {
            setWeightError(msg);
          }
          return { success: false, error: err?.message || msg };
        }
      }

      setWeightHistory((prev) => {
        const next = prev.filter((r) => r.id !== id);
        safeWriteJSON(STORAGE_KEYS.WEIGHT_HISTORY, next);
        return next;
      });
      return { success: true };
    },
    [activeUserId, client]
  );

  // --- BMR RPC Logging (calculate_and_log_bmr -> public.calculator_history) ---
  const logBmrCalculation = useCallback(
    ({
      age,
      gender,
      heightCm,
      weightKg,
      activityMultiplier = 1.2,
      goal = 'maintain',
      targetWeightKg = null,
      source = 'bmr',
    }) => {
      const parsedAge = parseInt(age, 10);
      const parsedHeight = parseFloat(heightCm);
      const parsedWeight = parseFloat(weightKg);
      const safeSource = source === 'goal' ? 'goal' : 'bmr';
      const statusField = safeSource === 'goal' ? 'goalStatus' : 'bmrStatus';

      const applyStatusToState = (resObj) => {
        const msgObj = buildBmrSyncStatusMessage(safeSource, resObj);
        if (msgObj) {
          setBmrCalculationState((prev) => ({
            ...(prev && typeof prev === 'object' ? prev : {}),
            [statusField]: msgObj,
          }));
        }
        return resObj;
      };

      if (!activeUserId || !client || typeof client.rpc !== 'function') {
        return Promise.resolve(
          applyStatusToState({
            success: false,
            skipped: true,
            reason: !activeUserId ? 'guest' : 'client_unavailable',
          })
        );
      }

      if (
        isNaN(parsedAge) ||
        isNaN(parsedHeight) ||
        isNaN(parsedWeight) ||
        parsedAge <= 0 ||
        parsedHeight <= 0 ||
        parsedWeight <= 0
      ) {
        return Promise.resolve(
          applyStatusToState({
            success: false,
            skipped: true,
            reason: 'invalid_input',
          })
        );
      }

      // Minor protection guard (< 18 never invokes RPC)
      if (parsedAge < 18) {
        return Promise.resolve(
          applyStatusToState({
            success: false,
            skipped: true,
            reason: 'minor',
          })
        );
      }

      let act = parseFloat(activityMultiplier);
      if (isNaN(act) || act <= 0) act = 1.2;

      const parsedTarget =
        targetWeightKg !== null && targetWeightKg !== undefined && targetWeightKg !== ''
          ? parseFloat(targetWeightKg)
          : NaN;
      const hasExplicitTarget = !isNaN(parsedTarget) && parsedTarget > 0;
      const safeGoal = ['lose', 'maintain', 'gain'].includes(goal) ? goal : 'maintain';

      const rpcGoal = hasExplicitTarget ? safeGoal : 'maintain';
      const rpcTargetWeight = hasExplicitTarget ? parsedTarget : parsedWeight;

      const payload = {
        p_age: parsedAge,
        p_gender: gender,
        p_height_cm: parsedHeight,
        p_weight_kg: parsedWeight,
        p_activity_multiplier: act,
        p_goal: rpcGoal,
        p_target_weight_kg: rpcTargetWeight,
      };

      const payloadKey = `${activeUserId}|${safeSource}|${parsedAge}|${gender}|${parsedHeight}|${parsedWeight}|${act}|${rpcGoal}|${rpcTargetWeight}`;
      const startSeq = sessionSeqRef.current;

      const runTask = async () => {
        if (sessionSeqRef.current !== startSeq) {
          return { success: false, skipped: true, reason: 'session_changed' };
        }

        if (lastLoggedBmrKeyRef.current === payloadKey) {
          return applyStatusToState({ success: false, skipped: true, reason: 'duplicate' });
        }

        try {
          const { data, error, status } = await client.rpc('calculate_and_log_bmr', payload);

          if (sessionSeqRef.current !== startSeq) {
            return { success: false, skipped: true, reason: 'session_changed' };
          }

          if (error) {
            const rpcStatus = status ?? error.status ?? null;
            const isAuthErr = isAuthRpcError(error, rpcStatus);
            const reason = isAuthErr ? 'auth_error' : 'rpc_error';
            console.error('NutriCare BMR RPC error:', {
              rpc: 'calculate_and_log_bmr',
              source: safeSource,
              status: rpcStatus,
              code: error.code ?? null,
              message: error.message ?? null,
              details: error.details ?? null,
              hint: error.hint ?? null,
              isAuthError: isAuthErr,
              isNetworkException: false,
              payloadMeta: {
                p_age: payload.p_age,
                p_gender: payload.p_gender,
                p_activity_multiplier: payload.p_activity_multiplier,
                p_goal: payload.p_goal,
                hasExplicitTarget,
              },
            });
            const failResult = { success: false, skipped: false, reason, error };
            const notice = buildBmrSyncStatusMessage(safeSource, failResult);
            setBmrSyncNotice(notice?.text || 'Calculation complete. Cloud sync failed.');
            return applyStatusToState(failResult);
          }

          lastLoggedBmrKeyRef.current = payloadKey;
          const confirmedRecord =
            data && typeof data === 'object' && !Array.isArray(data)
              ? data
              : {
                  rawResponse: data ?? null,
                  source: safeSource,
                  ...payload,
                };
          setLastBmrRecord(confirmedRecord);
          setBmrSyncNotice(null);
          return applyStatusToState({ success: true, skipped: false, data: data ?? null });
        } catch (err) {
          if (sessionSeqRef.current !== startSeq) {
            return { success: false, skipped: true, reason: 'session_changed' };
          }
          const errMessage = err?.message ? String(err.message) : String(err || 'Unknown error');
          const isNetworkException =
            err instanceof TypeError ||
            /network|fetch|timeout|abort|connection/i.test(errMessage);
          console.error('NutriCare BMR RPC exception:', {
            rpc: 'calculate_and_log_bmr',
            source: safeSource,
            status: err?.status ?? null,
            code: err?.code ?? null,
            name: err?.name ?? null,
            message: errMessage,
            details: err?.details ?? null,
            hint: err?.hint ?? null,
            isNetworkException,
          });
          const failResult = { success: false, skipped: false, reason: 'exception', error: err };
          const notice = buildBmrSyncStatusMessage(safeSource, failResult);
          setBmrSyncNotice(notice?.text || 'Calculation complete. Cloud sync failed.');
          return applyStatusToState(failResult);
        }
      };

      bmrPendingCountRef.current += 1;
      setBmrLogging(true);

      const nextInQueue = bmrQueueRef.current.catch(() => undefined).then(runTask);
      bmrQueueRef.current = nextInQueue.finally(() => {
        bmrPendingCountRef.current = Math.max(0, bmrPendingCountRef.current - 1);
        if (bmrPendingCountRef.current === 0) {
          setBmrLogging(false);
        }
      });

      return nextInQueue;
    },
    [activeUserId, client]
  );

  const updateBmrFormField = useCallback(
    (field, fieldValue) => {
      const prev = bmrFormInputsRef.current;
      const next = {
        ...(prev && typeof prev === 'object' ? prev : {}),
        [field]: String(fieldValue ?? ''),
      };
      bmrFormInputsRef.current = next;
      setBmrFormInputs(next);
      saveScopedBmrFormState(activeUserId, next);
    },
    [activeUserId]
  );

  // --- Automatic 24-hour Pantry Expiration & Multi-Tab Sync ---
  const syncPantryExpirationState = useCallback(
    (userId) => {
      const reconciled = reconcileScopedPantryState(userId);
      pantryFoodsRef.current = reconciled.pantry;
      setPantryFoods(reconciled.pantry);
      setPantryCycleStartedAt(reconciled.startedAt);
      return reconciled;
    },
    []
  );

  useEffect(() => {
    if (isInitializing) return undefined;

    const pantryKey = getPantryStorageKey(activeUserId);
    const cycleKey = getPantryCycleStartStorageKey(activeUserId);
    let expiryTimerId = null;

    if (pantryFoods.length > 0 && pantryCycleStartedAt !== null) {
      const remainingMs = pantryCycleStartedAt + PANTRY_TTL_MS - Date.now();
      if (remainingMs <= 0) {
        syncPantryExpirationState(activeUserId);
      } else {
        expiryTimerId = setTimeout(() => {
          syncPantryExpirationState(activeUserId);
        }, remainingMs);
      }
    }

    const handleWakeCheck = () => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'hidden'
      ) {
        return;
      }
      syncPantryExpirationState(activeUserId);
    };

    const handleStorageSync = (event) => {
      if (!event || event.key === null || event.key === pantryKey || event.key === cycleKey) {
        syncPantryExpirationState(activeUserId);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('focus', handleWakeCheck);
      window.addEventListener('storage', handleStorageSync);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleWakeCheck);
    }

    return () => {
      if (expiryTimerId) clearTimeout(expiryTimerId);
      if (typeof window !== 'undefined') {
        window.removeEventListener('focus', handleWakeCheck);
        window.removeEventListener('storage', handleStorageSync);
      }
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleWakeCheck);
      }
    };
  }, [
    activeUserId,
    isInitializing,
    pantryCycleStartedAt,
    pantryFoods.length,
    syncPantryExpirationState,
  ]);

  // --- Pantry, Targets & Diet Plan (public.user_diet_plans) ---
  const updatePantryFoods = useCallback(
    (updater) => {
      const result = applyScopedPantryUpdate(activeUserId, updater);
      pantryFoodsRef.current = result.pantry;
      setPantryFoods(result.pantry);
      setPantryCycleStartedAt(result.startedAt);
    },
    [activeUserId]
  );

  const saveBmrTarget = useCallback(
    (targetKcal) => {
      const val = Math.round(Number(targetKcal));
      if (!isNaN(val) && val > 0) {
        const keys = getDietTargetStorageKeys(activeUserId);
        safeSetItem(keys.bmr, String(val));
        setBmrTarget(val);
        safeSetItem(keys.source, 'bmr');
        setTargetSource('bmr');
      }
    },
    [activeUserId]
  );

  const setManualTargetValue = useCallback(
    (targetKcal) => {
      const val = parseInt(targetKcal, 10);
      const keys = getDietTargetStorageKeys(activeUserId);
      if (!isNaN(val) && val > 0) {
        safeSetItem(keys.manual, String(val));
        setManualTarget(val);
      } else {
        safeRemoveItem(keys.manual);
        setManualTarget(0);
      }
    },
    [activeUserId]
  );

  const setActiveTargetSource = useCallback(
    (source) => {
      const valid = source === 'manual' ? 'manual' : 'bmr';
      const keys = getDietTargetStorageKeys(activeUserId);
      safeSetItem(keys.source, valid);
      setTargetSource(valid);
    },
    [activeUserId]
  );

  const saveDietPlan = useCallback(
    async (planPayload) => {
      if (isDietPlanSavingRef.current) {
        return { success: false, skipped: true };
      }

      const startSeq = sessionSeqRef.current;
      isDietPlanSavingRef.current = true;
      setDietPlanSaving(true);
      setDietPlanError(null);
      const todayDate = getBangladeshDate();
      const resolvedSource =
        planPayload?.targetSource === 'manual' || planPayload?.targetSource === 'bmr'
          ? planPayload.targetSource
          : targetSource;

      const planData = {
        targetSource: resolvedSource,
        targetCalories: planPayload.targetCalories,
        plannedCalories: planPayload.plannedCalories,
        calorieDifference: planPayload.calorieDifference,
        targetStatus: planPayload.targetStatus,
        meals: planPayload.meals,
        suggestedAdditions: planPayload.suggestedAdditions || null,
      };

      try {
        if (activeUserId && client) {
          const { data, error } = await client
            .from('user_diet_plans')
            .upsert(
              {
                user_id: activeUserId,
                plan_date: todayDate,
                target_calories: planPayload.targetCalories,
                planned_calories: planPayload.plannedCalories,
                calorie_difference: planPayload.calorieDifference,
                target_status: planPayload.targetStatus,
                plan_data: planData,
                updated_at: new Date().toISOString(),
              },
              { onConflict: 'user_id,plan_date' }
            )
            .select();

          if (sessionSeqRef.current !== startSeq) {
            return error
              ? {
                  success: false,
                  error: `Plan generated, but cloud save failed: ${error.message || 'database error'}.`,
                }
              : { success: true };
          }

          if (error) {
            const msg = `Plan generated, but cloud save failed: ${error.message || 'database error'}.`;
            setDietPlanError(msg);
            return { success: false, error: msg };
          }
          if (Array.isArray(data) && data.length > 0) {
            setTodayDietPlan(data[0]);
          }
          return { success: true };
        }

        const guestRecord = {
          plan_date: todayDate,
          target_calories: planPayload.targetCalories,
          planned_calories: planPayload.plannedCalories,
          calorie_difference: planPayload.calorieDifference,
          target_status: planPayload.targetStatus,
          plan_data: planData,
        };
        safeWriteJSON(STORAGE_KEYS.GUEST_DIET_PLAN, guestRecord);
        setTodayDietPlan(guestRecord);
        return { success: true };
      } catch (err) {
        const msg = 'Plan generated, but an unexpected error occurred while saving.';
        if (sessionSeqRef.current === startSeq) {
          setDietPlanError(msg);
        }
        return { success: false, error: err?.message || msg };
      } finally {
        isDietPlanSavingRef.current = false;
        setDietPlanSaving(false);
      }
    },
    [activeUserId, client, targetSource]
  );

  const resetDietPlannerNewDay = useCallback(() => {
    updatePantryFoods([]);
    setTodayDietPlan(null);
    setDietPlanError(null);
    safeRemoveItem(STORAGE_KEYS.GUEST_DIET_PLAN);
    setManualTargetValue('');
    const nextSource = bmrTarget > 0 ? 'bmr' : 'manual';
    setActiveTargetSource(nextSource);
  }, [bmrTarget, setActiveTargetSource, setManualTargetValue, updatePantryFoods]);

  // --- Derived Dashboard Statistics ---
  const dashboardStats = useMemo(() => {
    let caloriesToday = 0;
    let mealCountToday = 0;
    ['breakfast', 'lunch', 'dinner', 'snacks'].forEach((meal) => {
      const items = dailyFoodLog?.[meal];
      if (Array.isArray(items)) {
        items.forEach((item) => {
          caloriesToday += Number(item.calories) || 0;
          mealCountToday += 1;
        });
      }
    });
    caloriesToday = Math.round(caloriesToday);

    const sortedWeights = sortWeightsAscending(weightHistory);
    const latestWeightObj = sortedWeights.length > 0 ? sortedWeights[sortedWeights.length - 1] : null;
    const firstWeightObj = sortedWeights.length > 0 ? sortedWeights[0] : null;
    const activeCalorieTarget = targetSource === 'manual' ? manualTarget : bmrTarget;

    return {
      caloriesToday,
      mealCountToday,
      latestWeight: latestWeightObj ? Number(latestWeightObj.weight) : null,
      latestWeightDate: latestWeightObj ? latestWeightObj.recorded_at : null,
      startingWeight: firstWeightObj ? Number(firstWeightObj.weight) : null,
      weightDiff:
        sortedWeights.length > 1
          ? Number((latestWeightObj.weight - firstWeightObj.weight).toFixed(1))
          : null,
      activeCalorieTarget: activeCalorieTarget > 0 ? activeCalorieTarget : null,
      targetSource,
      pantryCount: pantryFoods.length,
    };
  }, [bmrTarget, dailyFoodLog, manualTarget, pantryFoods.length, targetSource, weightHistory]);

  const value = useMemo(
    () => ({
      // Profile
      profile,
      profileLoading,
      profileSaving,
      profileError,
      saveProfile,

      // Food Log & History
      dailyFoodLog,
      foodHistoryLogs,
      foodLogLoading,
      foodLogSaving,
      foodLogError,
      addFoodEntry,
      removeFoodEntry,
      refreshFoodLog,

      // Weight History
      weightHistory,
      weightLoading,
      weightSaving,
      weightError,
      saveWeightEntry,
      deleteWeightEntry,

      // BMR RPC & Form State
      lastBmrRecord,
      bmrLogging,
      bmrSyncNotice,
      logBmrCalculation,
      bmrFormInputs,
      updateBmrFormField,
      bmrCalculationState,
      setBmrCalculationState,

      // Diet Planner & Pantry
      pantryFoods,
      updatePantryFoods,
      bmrTarget,
      saveBmrTarget,
      manualTarget,
      setManualTargetValue,
      targetSource,
      setActiveTargetSource,
      todayDietPlan,
      dietPlanLoading,
      dietPlanSaving,
      dietPlanError,
      saveDietPlan,
      resetDietPlannerNewDay,
      refreshDietPlan,

      // Dashboard Summary & Reload
      dashboardStats,
      reloadUserData: () => loadAllForSession(activeUserId),
    }),
    [
      activeUserId,
      addFoodEntry,
      bmrCalculationState,
      bmrFormInputs,
      bmrLogging,
      bmrSyncNotice,
      bmrTarget,
      dailyFoodLog,
      dashboardStats,
      deleteWeightEntry,
      dietPlanError,
      dietPlanLoading,
      dietPlanSaving,
      foodHistoryLogs,
      foodLogError,
      foodLogLoading,
      foodLogSaving,
      lastBmrRecord,
      loadAllForSession,
      logBmrCalculation,
      manualTarget,
      pantryFoods,
      profile,
      profileError,
      profileLoading,
      profileSaving,
      refreshDietPlan,
      refreshFoodLog,
      removeFoodEntry,
      resetDietPlannerNewDay,
      saveBmrTarget,
      saveDietPlan,
      saveProfile,
      saveWeightEntry,
      setActiveTargetSource,
      setManualTargetValue,
      targetSource,
      todayDietPlan,
      updateBmrFormField,
      updatePantryFoods,
      weightError,
      weightHistory,
      weightLoading,
      weightSaving,
    ]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  return useContext(AppDataContext);
}
