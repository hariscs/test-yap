'use client';

/**
 * Authentication Context
 *
 * Provides authentication state and methods throughout the app:
 * - Current user state
 * - Sign in with Google
 * - Sign out
 * - Loading states
 */

import { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

interface AuthContextType {
  user: User | null;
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Set persistence to LOCAL (persists across browser tabs and sessions)
    // This ensures auth state is shared across all subdomains in production
    const initAuth = async () => {
      try {
        if (auth) {
          await setPersistence(auth, browserLocalPersistence);
        }
      } catch (error) {
        console.error('Error setting persistence:', error);
      }
    };

    initAuth();

    // Listen for auth state changes
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);


  const signInWithGoogle = async () => {
    try {
      setError(null);
      if (!auth || !googleProvider) {
        throw new Error('Firebase auth not initialized');
      }
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      // Handle user cancellation gracefully
      if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        // User cancelled - this is expected behavior, don't throw
        console.log('Sign-in cancelled by user');
        return;
      }

      // For other errors, set error message and throw
      setError(err.message || 'Failed to sign in');
      throw err;
    }
  };

  const signOut = async () => {
    try {
      setError(null);
      if (!auth) {
        throw new Error('Firebase auth not initialized');
      }
      await firebaseSignOut(auth);
    } catch (err: any) {
      setError(err.message || 'Failed to sign out');
      throw err;
    }
  };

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
