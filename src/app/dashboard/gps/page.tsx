'use client';

import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { useActiveUsers } from '@/hooks/useActiveUsers';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';

const MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!;
const MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID!;

export default function GPSPage() {
  const { user } = useAuth();
  const activeUsers = useActiveUsers();
  console.log(activeUsers)

  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const selectedUser = activeUsers.find((u) => u.uid === selectedUid);

  return (
    <APIProvider apiKey={MAPS_API_KEY}>
      <div className="h-[calc(100vh-4rem)] w-full">
        <Map
          mapId={MAP_ID}
          defaultCenter={{ lat: 14.306943, lng: 121.047623 }}
          defaultZoom={16}
          gestureHandling="greedy"
          disableDefaultUI={false}
        >
          {activeUsers.map((u) => (
            <AdvancedMarker
              key={u.uid}
              position={{ lat: u.lat, lng: u.lng }}
              onClick={() => setSelectedUid(u.uid)}
            >
              {/* Blue pin for self, red for others */}
              <Pin
                background={u.uid === user?.uid ? '#3b82f6' : '#ef4444'}
                glyphColor="#fff"
                borderColor="#fff"
              />
            </AdvancedMarker>
          ))}

          {selectedUser && (
            <InfoWindow
              position={{ lat: selectedUser.lat, lng: selectedUser.lng }}
              onCloseClick={() => setSelectedUid(null)}
            >
              <div className="text-sm font-medium">
                {selectedUser.uid === user?.uid ? 'You' : (selectedUser.displayName ?? 'Anonymous')}
              </div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
}
