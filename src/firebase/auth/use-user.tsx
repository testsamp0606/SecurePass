'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '../provider';

/**
 * A hook that listens to the Firebase Auth state.
 * In Prototype Mode (no Firebase config), it checks local storage for a simulated session.
 */
export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Prototype Mode: Check for a simulated user session
      const savedUser = typeof window !== 'undefined' ? localStorage.getItem('secure_pass_mock_user') : null;
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          localStorage.removeItem('secure_pass_mock_user');
        }
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [auth]);

  return { user, loading };
}
