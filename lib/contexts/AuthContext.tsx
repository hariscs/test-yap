'use client';

/**
 * Authentication Context
 *
 * Provides authentication state and methods throughout the app:
 * - Current user state
 * - Sign in with Google
 * - Sign out
 * - Loading states
 *
 * CROSS-SUBDOMAIN AUTH:
 * Uses HTTP-only session cookies with domain=.yappdf.ai
 * 1. User signs in with Firebase (Google popup)
 * 2. ID token is sent to /api/auth/session to create session cookie
 * 3. Cookie is shared across all subdomains automatically
 * 4. On page load, we check the session cookie for auth state
 */

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

// Session user type (from cookie, not full Firebase User)
interface SessionUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: User | SessionUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
  error: null,
});

// Create session cookie from Firebase ID token
async function createSessionCookie(idToken: string): Promise<SessionUser | null> {
  try {
    const response = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      credentials: 'include', // Important for cookies
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.user || null;
  } catch {
    return null;
  }
}

// Check session cookie status
async function checkSessionCookie(): Promise<SessionUser | null> {
  try {
    const response = await fetch('/api/auth/session', {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    if (data.authenticated && data.user) {
      return data.user;
    }
    return null;
  } catch {
    return null;
  }
}

// Clear session cookie
async function clearSessionCookie(): Promise<void> {
  try {
    await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
      credentials: 'include',
    });
  } catch {
    // Ignore errors
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      // First, check session cookie (works across subdomains)
      const sessionUser = await checkSessionCookie();

      if (sessionUser && isMounted) {
        setUser(sessionUser);
        setLoading(false);
        return;
      }

      // If no session cookie, listen for Firebase auth state
      if (!auth) {
        if (isMounted) setLoading(false);
        return;
      }

      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (!isMounted) return;

        if (firebaseUser) {
          // User signed in via Firebase - create session cookie
          try {
            const idToken = await firebaseUser.getIdToken();
            await createSessionCookie(idToken);
          } catch {
            // Continue even if cookie creation fails
          }
          setUser(firebaseUser);
        } else {
          // No Firebase user - check session cookie again (might be from another subdomain)
          const sessionUser = await checkSessionCookie();
          setUser(sessionUser);
        }
        setLoading(false);
      });

      return () => {
        unsubscribe();
      };
    };

    initAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    try {
      setError(null);

      if (!auth || !googleProvider) {
        throw new Error('Firebase auth not initialized');
      }

      const result = await signInWithPopup(auth, googleProvider);

      // Create session cookie for cross-subdomain auth
      if (result.user) {
        const idToken = await result.user.getIdToken();
        await createSessionCookie(idToken);
      }
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        return;
      }
      setError(err.message || 'Failed to sign in');
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      setError(null);

      // Clear session cookie first
      await clearSessionCookie();

      // Then sign out from Firebase if available
      if (auth) {
        await firebaseSignOut(auth);
      }

      setUser(null);
    } catch (err: any) {
      setError(err.message || 'Failed to sign out');
      throw err;
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        signOut,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
