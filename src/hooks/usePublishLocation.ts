'use client';

import { useEffect } from 'react';
import { ref, onDisconnect, set } from 'firebase/database';
import { database } from '@/lib/firebase/client';
import { User } from 'firebase/auth';

export function usePublishLocation(user: User | null) {
  useEffect(() => {
    if (!user) return;

    const presenceRef = ref(database, `presence/${user.uid}`);

    // Remove user's node from DB as soon as they disconnect
    onDisconnect(presenceRef).remove();

    // Start watching GPS
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        set(presenceRef, {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          displayName: user.displayName,
          photoURL: user.photoURL,
          online: true,
        });
      },
      (error) => console.error(`Geolocation error [code ${error.code}]: ${error.message}`),
      { enableHighAccuracy: true, maximumAge: 5000 }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
      // Manually remove presence on component unmount (page navigation)
      set(presenceRef, null);
    };
  }, [user]);
}
