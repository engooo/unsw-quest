import { BadgeType } from '@/config/badges';
import { Badge } from '@/types/Badge';
import * as turf from '@turf/turf';
import MapView, { LatLng, Region } from 'react-native-maps';
import LocationData from '../constants/LocationData';

export const EXPLORER_BADGE: Badge = BadgeType.ChristopherColombo;

export const UNSW_BOUNDS = {
  north: -33.9138,
  south: -33.9205,
  east: 151.2357,
  west: 151.2249,
  minDelta: 0, // min zoom (prevents zooming in too far)
  maxDelta: 0.01, // max zoom out
};

export const UNSW_REGION: Region = {
  latitude: -33.917347,
  longitude: 151.231267,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};
// Function to check if a point is inside a polygon using Turf.js
export const isPointInPolygon = (point: LatLng, polygon: LatLng[]): boolean => {
  try {
    // Convert LatLng array to GeoJSON coordinates format [longitude, latitude]
    const polygonCoords = polygon.map((coord) => [coord.longitude, coord.latitude]);
    // Close the polygon by adding the first point at the end if it's not already closed
    if (
      polygonCoords[0][0] !== polygonCoords[polygonCoords.length - 1][0] ||
      polygonCoords[0][1] !== polygonCoords[polygonCoords.length - 1][1]
    ) {
      polygonCoords.push(polygonCoords[0]);
    }

    const turfPoint = turf.point([point.longitude, point.latitude]);
    const turfPolygon = turf.polygon([polygonCoords]);

    return turf.booleanPointInPolygon(turfPoint, turfPolygon);
  } catch (error) {
    console.error('Error checking point in polygon:', error);
    return false;
  }
};

export const determineColour = (location: LocationData, visited: string[]): string => {
  if (!is_visited(location.name, visited)) return 'rgba(75, 75, 75, 0.6)';

  switch (location.type) {
    case 'building':
      return `rgba(142, 209, 240, 0.8)`;
    case 'grass':
      return `rgba(80, 210, 135, 0.8)`;
    default:
      return `rgba(218, 81, 95, 0.8)`; // Red for oh no!
  }
};

export const determineStrokeColor = (
  location: LocationData,
  currentBuilding: LocationData | null,
  visited: string[],
): string => {
  if (currentBuilding?.name === location.name) {
    if (is_visited(location.name, visited)) {
      return 'rgba(0, 50, 0, 1)';
    } else {
      return 'rgba(140, 0, 150, 1)';
    }
  } else {
    return 'rgba(0, 0, 0, 0)';
  }
};

export const is_visited = (location: string, visited: string[]) => {
  return visited.includes(location);
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

export const clampRegion = (region: Region): Region => {
  const latitude = clamp(region.latitude, UNSW_BOUNDS.south, UNSW_BOUNDS.north);
  const longitude = clamp(region.longitude, UNSW_BOUNDS.west, UNSW_BOUNDS.east);
  const latitudeDelta = clamp(region.latitudeDelta, UNSW_BOUNDS.minDelta, UNSW_BOUNDS.maxDelta);
  const longitudeDelta = clamp(region.longitudeDelta, UNSW_BOUNDS.minDelta, UNSW_BOUNDS.maxDelta);

  return { latitude, longitude, latitudeDelta, longitudeDelta };
};

export const handleRegionChangeComplete = (
  newRegion: Region,
  isAnimatingRef: React.RefObject<boolean>,
  mapRef: React.RefObject<MapView | null>,
  animationTimeoutRef: React.RefObject<NodeJS.Timeout | null>,
) => {
  // Skip if we are currently animating to avoid infinite loops
  if (isAnimatingRef.current) {
    return;
  }

  const clamped = clampRegion(newRegion);

  const hasChanged =
    Math.abs(clamped.latitude - newRegion.latitude) > 0.0001 ||
    Math.abs(clamped.longitude - newRegion.longitude) > 0.0001 ||
    Math.abs(clamped.latitudeDelta - newRegion.latitudeDelta) > 0.0001 ||
    Math.abs(clamped.longitudeDelta - newRegion.longitudeDelta) > 0.0001;

  if (hasChanged && mapRef.current) {
    isAnimatingRef.current = true;

    // Clear any existing timeout
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }

    mapRef.current.animateToRegion(clamped, 300);

    // Reset animation flag after a delay
    animationTimeoutRef.current = setTimeout(() => {
      isAnimatingRef.current = false;
    }, 500);
  }
};
