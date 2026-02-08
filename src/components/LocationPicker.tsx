'use client';

import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  Pin,
  MapMouseEvent 
} from '@vis.gl/react-google-maps';
import { PostLocation } from '@/schemas/PostSchema';
import { coordinatesToAddress } from '@/lib/geocoding';

interface LocationPickerProps {
  onLocationChange?: (location: PostLocation) => void;
  location?: PostLocation;
}

export default function LocationPicker({
  onLocationChange,
  location = { coordinates: { lat: 14.306943, lng: 121.047623 }, address: '824X+R4Q, Carmona, Cavite, Philippines' }
}: LocationPickerProps) {
  const handleMapClick = async (ev: MapMouseEvent) => {
    if (ev.detail.latLng) {
      const address = await coordinatesToAddress(
        ev.detail.latLng.lat, 
        ev.detail.latLng.lng, 
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string
      );

      onLocationChange?.({ coordinates: ev.detail.latLng, address });
    }
  };

  const handleMarkerDragEnd = async (ev: google.maps.MapMouseEvent) => {
    if (ev.latLng) {
      const address = await coordinatesToAddress(
        ev.latLng.lat(),
        ev.latLng.lng(), 
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string
      );

      onLocationChange?.({ coordinates: { lat: ev.latLng.lat(), lng: ev.latLng.lng() }, address: address });
    }
  };

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}>
      <div className="space-y-4">
        <div style={{ height: '400px', width: '100%', borderRadius: '0.5rem' }}>
          <Map
            defaultZoom={13}
            defaultCenter={location.coordinates}
            mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID}
            onClick={handleMapClick}
            gestureHandling={'greedy'}
            disableDefaultUI={true}
          >
            <AdvancedMarker 
              position={location.coordinates} 
              draggable={true}
              onDragEnd={handleMarkerDragEnd}
            >
              <Pin />
            </AdvancedMarker>
          </Map>
        </div>
        
        <div className="rounded-md border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-50 mb-2">
            Location Details
          </h3>
          <div className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <p>Address: <span className="font-semibold text-zinc-900 dark:text-zinc-50">{location.address || 'N/A'}</span></p>
            <p>Latitude: <span className="font-semibold text-zinc-900 dark:text-zinc-50">{location.coordinates.lat.toFixed(6)}</span></p>
            <p>Longitude: <span className="font-semibold text-zinc-900 dark:text-zinc-50">{location.coordinates.lng.toFixed(6)}</span></p>
          </div>
        </div>
      </div>
    </APIProvider>
  );
}