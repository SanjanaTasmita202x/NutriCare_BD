import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSupabaseClient } from '../lib/supabaseClient.js';

const AuthContext = createContext({
  session: null,
  user: null,
  authSession: null,
  isAuthenticated: false,
  isInitializing: true,
  isAuthSubmitting: false,
  authError: null,
  authNotice: null,
  isClientReady: false,
  clearAuthMessages: () => {},
  signIn: async () => ({ success: false }),
  signUp: async () => ({ success: false }),
  signOut: async () => ({ success: false }),
});

/**
 * AuthProvider — Manages Supabase Auth session initialization, sign-in,
 * sign-up, logout, and onAuthStateChange subscriptions.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isAuthSubmitting, setIsAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authNotice, setAuthNotice] = useState(null);

  const client = getSupabaseClient();
  const isClientReady = Boolean(client && client.auth);

  const clearAuthMessages = useCallback(() => {
    setAuthError(null);
    setAuthNotice(null);
  }, []);

  useEffect(() => {
    let isMounted = true;

    if (!client || !client.auth) {
      setSession(null);
      setUser(null);
      setIsInitializing(false);
      return () => {
        isMounted = false;
      };
    }

    async function restoreSession() {
      try {
        const { data, error } = await client.auth.getSession();
        if (!isMounted) return;

        if (!error && data?.session?.user) {
          setSession(data.session);
          setUser(data.session.user);
        } else {
          setSession(null);
          setUser(null);
        }
      } catch (err) {
        console.warn('NutriCare Auth: Session restoration note:', err);
        if (isMounted) {
          setSession(null);
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    }

    restoreSession();

    const { data: subscriptionData } = client.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;
      console.log('NutriCare Auth State Change:', event);

      if (nextSession && nextSession.user) {
        setSession(nextSession);
        setUser(nextSession.user);
      } else {
        setSession(null);
        setUser(null);
      }
      setIsInitializing(false);
    });

    return () => {
      isMounted = false;
      subscriptionData?.subscription?.unsubscribe();
    };
  }, [client]);

  const signIn = useCallback(
    async (rawEmail, password) => {
      setAuthError(null);
      setAuthNotice(null);

      const email = String(rawEmail || '').trim().toLowerCase();
      const pass = String(password || '');

      if (!email || !pass) {
        const msg = 'Please enter both email and password.';
        setAuthError(msg);
        return { success: false, error: msg };
      }

      if (!client || !client.auth) {
        const msg = 'Supabase client is not available. Please try again.';
        setAuthError(msg);
        return { success: false, error: msg };
      }

      setIsAuthSubmitting(true);
      try {
        const { data, error } = await client.auth.signInWithPassword({
          email,
          password: pass,
        });

        if (error) {
          let friendlyMsg = error.message || 'Login failed. Please check your credentials.';
          const lower = (error.message || '').toLowerCase();
          if (lower.includes('invalid login credentials')) {
            friendlyMsg = 'Invalid email or password. Please try again.';
          } else if (lower.includes('email not confirmed')) {
            friendlyMsg = 'Please check your email and confirm your account before signing in.';
          }
          setAuthError(friendlyMsg);
          return { success: false, error: friendlyMsg };
        }

        if (data?.user) {
          setSession(data.session || null);
          setUser(data.user);
          return { success: true, user: data.user, session: data.session || null };
        }

        const fallbackMsg = 'Login did not return a user session.';
        setAuthError(fallbackMsg);
        return { success: false, error: fallbackMsg };
      } catch (err) {
        console.error('Unexpected login error:', err);
        const msg = 'Network or connection error. Please try again.';
        setAuthError(msg);
        return { success: false, error: msg };
      } finally {
        setIsAuthSubmitting(false);
      }
    },
    [client]
  );

  const signUp = useCallback(
    async (rawEmail, password, confirmPassword) => {
      setAuthError(null);
      setAuthNotice(null);

      const email = String(rawEmail || '').trim().toLowerCase();
      const pass = String(password || '');
      const confirm = String(confirmPassword || '');

      if (!email || !pass || !confirm) {
        const msg = 'Please fill in all fields.';
        setAuthError(msg);
        return { success: false, error: msg };
      }

      if (pass.length < 8) {
        const msg = 'Password must be at least 8 characters long.';
        setAuthError(msg);
        return { success: false, error: msg };
      }

      if (pass !== confirm) {
        const msg = 'Passwords do not match.';
        setAuthError(msg);
        return { success: false, error: msg };
      }

      if (!client || !client.auth) {
        const msg = 'Supabase client is not available. Please try again.';
        setAuthError(msg);
        return { success: false, error: msg };
      }

      setIsAuthSubmitting(true);
      try {
        const { data, error } = await client.auth.signUp({
          email,
          password: pass,
        });

        if (error) {
          let friendlyMsg = error.message || 'Sign up failed. Please try again.';
          if ((error.message || '').toLowerCase().includes('already registered')) {
            friendlyMsg = 'An account with this email already exists. Please sign in.';
          }
          setAuthError(friendlyMsg);
          return { success: false, error: friendlyMsg };
        }

        if (data?.user) {
          // Handle Supabase v2 obfuscated response when email confirmation is enabled
          if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
            const msg = 'An account with this email already exists. Please sign in.';
            setAuthError(msg);
            return { success: false, error: msg };
          }

          if (data.session) {
            setSession(data.session);
            setUser(data.user);
            return {
              success: true,
              requiresEmailConfirmation: false,
              user: data.user,
              session: data.session,
            };
          }

          const notice =
            'Account created! Please check your email inbox to verify your email address before signing in.';
          setAuthNotice(notice);
          return {
            success: true,
            requiresEmailConfirmation: true,
            user: data.user,
            session: null,
            notice,
          };
        }

        const fallbackMsg = 'Sign up did not complete. Please try again.';
        setAuthError(fallbackMsg);
        return { success: false, error: fallbackMsg };
      } catch (err) {
        console.error('Unexpected signup error:', err);
        const msg = 'Network or connection error. Please try again.';
        setAuthError(msg);
        return { success: false, error: msg };
      } finally {
        setIsAuthSubmitting(false);
      }
    },
    [client]
  );

  const signOut = useCallback(async () => {
    setAuthError(null);
    setAuthNotice(null);
    setIsAuthSubmitting(true);

    try {
      if (client && client.auth) {
        await client.auth.signOut();
      }
      setSession(null);
      setUser(null);
      return { success: true };
    } catch (err) {
      console.warn('Sign out warning:', err);
      setSession(null);
      setUser(null);
      return { success: false, error: err?.message || 'Sign out error' };
    } finally {
      setIsAuthSubmitting(false);
    }
  }, [client]);

  const authSession = useMemo(() => {
    if (user && user.id) {
      return {
        id: user.id,
        email: user.email || '',
        user,
      };
    }
    if (session && session.user) {
      return {
        id: session.user.id,
        email: session.user.email || '',
        user: session.user,
      };
    }
    return null;
  }, [session, user]);

  const value = useMemo(
    () => ({
      session,
      user,
      authSession,
      isAuthenticated: Boolean(authSession?.id),
      isInitializing,
      isAuthSubmitting,
      authError,
      authNotice,
      isClientReady,
      clearAuthMessages,
      signIn,
      signUp,
      signOut,
    }),
    [
      session,
      user,
      authSession,
      isInitializing,
      isAuthSubmitting,
      authError,
      authNotice,
      isClientReady,
      clearAuthMessages,
      signIn,
      signUp,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
