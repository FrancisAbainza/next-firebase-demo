'use client';

import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '@/lib/firebase/client';

export interface ActiveUser {
  uid: string;
  lat: number;
  lng: number;
  displayName: string | null;
  photoURL: string | null;
}

export function useActiveUsers() {
  const [activeUsers, setActiveUsers] = useState<ActiveUser[]>([]);

  useEffect(() => {
    const presenceRef = ref(database, 'presence');

    // Listen for changes in the 'presence' node of Realtime DB
    const unsubscribe = onValue(
      presenceRef,
      (snapshot) => {
        const data = snapshot.val() as Record<string, Omit<ActiveUser, 'uid'>> | null;
        if (!data) {
          setActiveUsers([]);
          return;
        }
        const users = Object.entries(data).map(([uid, value]) => ({
          uid,
          ...value,
        }));
        setActiveUsers(users);
      },
      (error) => console.error('useActiveUsers error:', error)
    );

    return () => unsubscribe();
  }, []);

  return activeUsers;
}
