/**
 * Minimal localStorage helpers for guest Profile fallback in nutricare-github-pages-ready.
 */

export const STORAGE_KEYS = {
  GUEST_PROFILE: 'nutritrack_guest_profile',
  LEGACY_GUEST_PROFILE: 'nutritrack_profile',
};

function getStorage() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage || null;
  } catch {
    return null;
  }
}

export function safeGetItem(key, fallback = null) {
  const storage = getStorage();
  if (!storage || !key) return fallback;
  try {
    const val = storage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

export function safeSetItem(key, value) {
  const storage = getStorage();
  if (!storage || !key) return false;
  try {
    storage.setItem(key, String(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveItem(key) {
  const storage = getStorage();
  if (!storage || !key) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function safeReadJSON(key, fallback = null) {
  const raw = safeGetItem(key, null);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function safeWriteJSON(key, value) {
  try {
    return safeSetItem(key, JSON.stringify(value));
  } catch {
    return false;
  }
}
