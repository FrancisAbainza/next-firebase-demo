export async function coordinatesToAddress(
  latitude: number,
  longitude: number,
  apiKey: string
): Promise<string> {
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geocoding API error: ${response.statusText}`);
    }

    const data = (await response.json()) as {
      results?: Array<{ formatted_address?: string }>;
      status?: string;
    };

    if (data.status === 'ZERO_RESULTS' || !data.results?.length) {
      return 'Address not found';
    }

    return data.results[0]?.formatted_address || 'Address unavailable';
  } catch (error) {
    console.error('Failed to resolve address:', error);
    return 'Address unavailable';
  }
}
