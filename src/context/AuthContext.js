// Firebase Auth context
// Handles sign in, sign up, sign out, and auth state
// DEV MODE: Uses mock user when Firebase is not configured

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../utils/firebase';
import { MOCK_ME } from '../data/mock_data';

const AuthContext = createContext();

// DEV: Use mock user for development
const USE_MOCK = true;

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    USE_MOCK
      ? { uid: MOCK_ME.uid, displayName: MOCK_ME.displayName, email: MOCK_ME.email, profile: MOCK_ME }
      : null
  );
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (email, password) => {
    if (USE_MOCK) return user;
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  };

  const signUp = async (email, password, displayName) => {
    if (USE_MOCK) return user;
    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
      await updateProfile(result.user, { displayName });
    }
    return result.user;
  };

  const signOut = async () => {
    if (USE_MOCK) return;
    await firebaseSignOut(auth);
  };

  const value = {
    user,
    isLoading,
    signIn,
    signUp,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
