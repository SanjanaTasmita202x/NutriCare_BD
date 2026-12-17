import { createClient } from '@supabase/supabase-js';

// ==========================================================================
// src/lib/supabaseClient.js - NutriCare BD Supabase Client Initializer
// Project Reference: skgamxxwytfiibshnjiu
// ==========================================================================

export const SUPABASE_URL = 'https://skgamxxwytfiibshnjiu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_7FfUJarkHM-gid5-i4AFHg_qyy0Gwq2';

let cachedClient = null;

/**
 * Lazily initializes and returns the singleton Supabase client using the
 * bundled `@supabase/supabase-js` v2 npm package.
 * @returns {import('@supabase/supabase-js').SupabaseClient | null}
 */
export function getSupabaseClient() {
  if (cachedClient) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return cachedClient;
  } catch (err) {
    console.error('NutriCare BD: Failed to initialize Supabase client:', err);
    return null;
  }
}

export function isSupabaseAvailable() {
  return Boolean(getSupabaseClient());
}

export const supabase = getSupabaseClient();
