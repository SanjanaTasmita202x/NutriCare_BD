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
import { STORAGE_KEYS, safeReadJSON, safeWriteJSON } from '../utils/storage.js';

const AppDataContext = createContext({});

/**
 * Minimal AppDataProvider — Synchronizes Profile data with Supabase (`public.profiles`)
 * when authenticated and falls back to Guest `localStorage` when unauthenticated.
 */
export function AppDataProvider({ children }) {
  const { authSession, isInitializing } = useAuth();
  const client = getSupabaseClient();
  const activeUserId = authSession?.id || null;

  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState(null);

  // Sequence guard to prevent stale cross-user updates during account switches
  const sessionSeqRef = useRef(0);

  const loadAllForSession = useCallback(
    async (userId) => {
      const seq = ++sessionSeqRef.current;

      setProfile(null);
      setProfileError(null);

      if (userId && client) {
        setProfileLoading(true);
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
        return;
      }

      // Guest Mode Fallback (localStorage only, zero Supabase calls)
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

      setProfileLoading(false);
    },
    [client]
  );

  useEffect(() => {
    if (!isInitializing) {
      loadAllForSession(activeUserId);
    }
  }, [activeUserId, isInitializing, loadAllForSession]);

  const saveProfile = useCallback(
    async ({ name, age, gender, height, weight }) => {
      setProfileError(null);
      const cleanName = String(name || '').trim();
      const parsedAge = parseInt(age, 10);
      const parsedHeight = parseFloat(height);
      const parsedWeight = parseFloat(weight);

      if (!cleanName) return { success: false, error: 'Please enter your full name.' };
      if (cleanName.length > 100) {
        return { success: false, error: 'Name cannot exceed 100 characters.' };
      }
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

  const value = useMemo(
    () => ({
      profile,
      profileLoading,
      profileSaving,
      profileError,
      saveProfile,
      reloadUserData: () => loadAllForSession(activeUserId),
    }),
    [profile, profileLoading, profileSaving, profileError, saveProfile, loadAllForSession, activeUserId]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  return useContext(AppDataContext);
}
