/**
 * Firebase Configuration and Initialization
 *
 * This file sets up Firebase for:
 * - Google OAuth Authentication
 * - Firestore Database (usage tracking)
 * - Security rules enforcement
 */

import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase (works on both client and server for API routes)
let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;
let googleProvider: GoogleAuthProvider | undefined;

try {
  // Initialize app (both client and server)
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }

  // Initialize Firestore (works on both client and server)
  if (app) {
    db = getFirestore(app);
  }

  // Initialize Auth only on client-side
  if (typeof window !== 'undefined' && app) {
    try {
      auth = getAuth(app);

      // Configure Google Auth Provider
      googleProvider = new GoogleAuthProvider();
      googleProvider.setCustomParameters({
        prompt: 'select_account', // Always show account selector
      });
    } catch (e) {
      console.warn('Firebase Auth initialization failed:', e);
    }
  }
} catch (e) {
  console.warn('Firebase initialization failed:', e);
}

export { auth, db, googleProvider };
export default app;
