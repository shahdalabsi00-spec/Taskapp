import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { useEffect, useState } from 'react';
import { registrationInProgress } from '../services/authService';

export function useAuthState() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), user => {
      if (registrationInProgress) {
        return;
      }
      setIsLoggedIn(user !== null);
      setCheckingSession(false);
    });
    return unsubscribe;
  }, []);

  return { isLoggedIn, checkingSession };
}
