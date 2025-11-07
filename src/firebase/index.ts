// Offline stub exports to avoid breaking imports
export function initializeFirebase() {
  return { firebaseApp: null as any, auth: null as any, firestore: null as any };
}
export * from './provider';
// Offline stub: provide a no-op useUser hook for compatibility
import { useEffect, useState } from 'react';

export function useUser() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    try {
      const isGuest = typeof window !== 'undefined' && sessionStorage.getItem('guestMode') === 'true';
      if (isGuest) {
        setUser({ uid: 'guest', displayName: sessionStorage.getItem('displayName') || 'Guest' });
      } else {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);
  return { user, loading };
}
