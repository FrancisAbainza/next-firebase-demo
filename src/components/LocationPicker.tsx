'use client';

import { useEffect, useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  MapMouseEvent,
  useMap
} from '@vis.gl/react-google-maps';
import { PostLocation } from '@/schemas/PostSchema';
import { coordinatesToAddress } from '@/lib/geocoding';
import { getCurrentLocation } from '@/lib/geolocation';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

interface LocationPickerProps {
  onLocationChange?: (location: PostLocation) => void;
  location?: PostLocation;
}

interface MapContentProps {
  location?: PostLocation;
  onMarkerDragEnd: (ev: google.maps.MapMouseEvent) => void;
}

function MapContent({ location, onMarkerDragEnd }: MapContentProps) {
  const map = useMap();

  useEffect(() => {
    if (!map || !location?.coordinates) {
      return;
    }

    map.panTo(location.coordinates);
  }, [map, location?.coordinates]);

  if (!location) {
    return null;
  }

  return (
    <AdvancedMarker
      position={location.coordinates}
      draggable={true}
      onDragEnd={onMarkerDragEnd}
    >
      <Pin />
    </AdvancedMarker>
  );
}

export default function LocationPicker({
  onLocationChange,
  location,
}: LocationPickerProps) {
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const handleUseCurrentLocation = async () => {
    setIsLoadingLocation(true);
    try {
      const { latitude, longitude } = await getCurrentLocation();
      const address = await coordinatesToAddress(
        latitude,
        longitude,
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string
      );

      onLocationChange?.({ coordinates: { lat: latitude, lng: longitude }, address });
    } catch (error) {
      console.error('Error getting current location:', error);
      alert(error instanceof Error ? error.message : 'Failed to get current location');
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleMapClick = async (ev: MapMouseEvent) => {
    setIsLoadingLocation(true);
    if (ev.detail.latLng) {
      const address = await coordinatesToAddress(
        ev.detail.latLng.lat,
        ev.detail.latLng.lng,
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string
      );

      onLocationChange?.({ coordinates: ev.detail.latLng, address });
    }
    setIsLoadingLocation(false);
  };

  const handleMarkerDragEnd = async (ev: google.maps.MapMouseEvent) => {
    setIsLoadingLocation(true);
    if (ev.latLng) {
      const address = await coordinatesToAddress(
        ev.latLng.lat(),
        ev.latLng.lng(),
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string
      );

      onLocationChange?.({ coordinates: { lat: ev.latLng.lat(), lng: ev.latLng.lng() }, address: address });
    }
    setIsLoadingLocation(false);
  };

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}>
      <div className="space-y-4">
        <div className="relative h-100 w-full rounded-lg overflow-hidden">
          {isLoadingLocation && (
            <div className="absolute z-10 flex h-full w-full items-center justify-center bg-black/50 text-white text-lg font-medium">
              Getting location...
            </div>
          )}
          <Map
            defaultZoom={15}
            defaultCenter={location?.coordinates || { lat: 37.7749, lng: -122.4194 }} // Default to San Francisco
            mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID}
            onClick={handleMapClick}
            gestureHandling={'greedy'}
          >
            <MapContent location={location} onMarkerDragEnd={handleMarkerDragEnd} />
          </Map>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleUseCurrentLocation}
          disabled={isLoadingLocation}
          className="w-full"
        >
          <MapPin className="mr-2 h-4 w-4" />
          {isLoadingLocation ? 'Getting location...' : 'Use Current Location'}
        </Button>

        {location && (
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
        )}
      </div>
    </APIProvider>
  );
}