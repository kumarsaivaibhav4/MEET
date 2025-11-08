// Authentication context provider
// Manages user authentication state and provides auth methods to the entire app
// Uses React Context API for global state management

'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  AuthError
} from 'firebase/auth';
import { auth } from './firebase';

// Define the shape of our auth context
interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

// Create the context with undefined as default
// This will be provided by AuthProvider component
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider component
 * Wraps the application and provides authentication state and methods
 * Listens to Firebase auth state changes and updates context accordingly
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Listen to Firebase auth state changes
  // This effect runs once on mount and sets up a listener
  // that updates user state whenever auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  /**
   * Sign up with email and password
   * Creates a new user account and sets their display name
   * @param email - User's email address
   * @param password - User's password (min 6 characters)
   * @param displayName - User's display name
   */
  const signup = async (email: string, password: string, displayName: string) => {
    try {
      setError(null);
      // Create user account with email and password
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update user profile with display name
      await updateProfile(result.user, { displayName });
      
      // Refresh user to get updated profile
      setUser(result.user);
    } catch (err) {
      // Handle Firebase auth errors
      const authError = err as AuthError;
      const errorMessage = getAuthErrorMessage(authError.code);
      setError(errorMessage);
      throw err;
    }
  };

  /**
   * Sign in with email and password
   * Authenticates existing user
   * @param email - User's email address
   * @param password - User's password
   */
  const login = async (email: string, password: string) => {
    try {
      setError(null);
      // Sign in user with email and password
      const result = await signInWithEmailAndPassword(auth, email, password);
      setUser(result.user);
    } catch (err) {
      // Handle Firebase auth errors
      const authError = err as AuthError;
      const errorMessage = getAuthErrorMessage(authError.code);
      setError(errorMessage);
      throw err;
    }
  };

  /**
   * Sign out current user
   * Clears user state and removes auth token
   */
  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
      setUser(null);
    } catch (err) {
      const authError = err as AuthError;
      const errorMessage = getAuthErrorMessage(authError.code);
      setError(errorMessage);
      throw err;
    }
  };

  /**
   * Clear error message
   * Used to dismiss error notifications
   */
  const clearError = () => setError(null);

  // Provide auth context to all children
  const value: AuthContextType = {
    user,
    loading,
    error,
    signup,
    login,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Custom hook to use auth context
 * Must be used within AuthProvider
 * @returns Auth context with user, loading, error, and auth methods
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

/**
 * Convert Firebase error codes to user-friendly messages
 * @param code - Firebase error code
 * @returns User-friendly error message
 */
function getAuthErrorMessage(code: string): string {
  const errorMessages: Record<string, string> = {
    'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password must be at least 6 characters long.',
    'auth/user-not-found': 'No account found with this email address.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/too-many-requests': 'Too many login attempts. Please try again later.',
    'auth/operation-not-allowed': 'Email/password authentication is not enabled.',
    'auth/invalid-credential': 'Invalid email or password.',
  };

  return errorMessages[code] || 'An authentication error occurred. Please try again.';
}
