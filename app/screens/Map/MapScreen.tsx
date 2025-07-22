import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { LatLng, Marker, Polygon, Region } from 'react-native-maps';
import { useRef, useState } from 'react';
import { View } from 'react-native';
import React from 'react';

const buildingData = require('@/mapdata/locations.json');

interface Location {
  coordinates: LatLng[];
  holes: LatLng[][];
  name: string;
  type: string;
  center: LatLng;
}

const determineColour = (type: string, visited: boolean): string => {
  if (!visited) return "rgba(75, 75, 75, 0.6)";
  switch (type) {
    case "building":
      return `rgba(142, 209, 240, 0.8)`;
    case "grass":
      return `rgba(80, 210, 135, 0.8)`;
    default:
      return `rgba(218, 81, 95, 0.8)`;
  }
};

const is_visited = (location: string) => {
  return true;
};

const UNSW_BOUNDS = {
  north: -33.9138,
  south: -33.9205,
  east: 151.2357,
  west: 151.2249,
  minDelta: 0,
  maxDelta: 0.01,
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

const clampRegion = (region: Region): Region => {
  const latitude = clamp(region.latitude, UNSW_BOUNDS.south, UNSW_BOUNDS.north);
  const longitude = clamp(region.longitude, UNSW_BOUNDS.west, UNSW_BOUNDS.east);
  const latitudeDelta = clamp(region.latitudeDelta, UNSW_BOUNDS.minDelta, UNSW_BOUNDS.maxDelta);
  const longitudeDelta = clamp(region.longitudeDelta, UNSW_BOUNDS.minDelta, UNSW_BOUNDS.maxDelta);
  return { latitude, longitude, latitudeDelta, longitudeDelta };
};

const isOverlapping = (
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number }
): boolean => {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
};

const MapScreen = () => {
  const mapRef = useRef<MapView>(null);
  const [visibleLabels, setVisibleLabels] = useState<Set<string>>(new Set());

  const handleRegionChangeComplete = async (newRegion: Region) => {
    const clamped = clampRegion(newRegion);

    if (!mapRef.current) return;

    try {
      const labelWidth = 50;
      const labelHeight = 20;
      const occupiedRects: { x: number; y: number; w: number; h: number }[] = [];
      const newVisibleLabels = new Set<string>();

      const screenCoords = await Promise.all(
        buildingData.map(async (location: Location) => {
          const point = await mapRef.current!.pointForCoordinate(location.center);
          return { name: location.name, point };
        })
      );

      for (const { name, point } of screenCoords) {
        const rect = {
          x: point.x - labelWidth / 2,
          y: point.y - labelHeight / 2,
          w: labelWidth,
          h: labelHeight,
        };

        if (!occupiedRects.some(r => isOverlapping(r, rect))) {
          occupiedRects.push(rect);
          newVisibleLabels.add(name);
        }
      }

      setVisibleLabels(newVisibleLabels);
    } catch (err) {
      console.warn("Could not calculate visible labels", err);
    }

    const hasChanged =
      clamped.latitude !== newRegion.latitude ||
      clamped.longitude !== newRegion.longitude ||
      clamped.latitudeDelta !== newRegion.latitudeDelta ||
      clamped.longitudeDelta !== newRegion.longitudeDelta;

    if (hasChanged && mapRef.current) {
      mapRef.current.animateToRegion(clamped, 100);
    }
  };

  return (
    <SafeAreaView>
      <Text>Journey Map</Text>
      <MapView
        ref={mapRef}
        style={{ width: '100%', height: 600 }}
        initialRegion={{
          latitude: -33.917347,
          longitude: 151.231267,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsPointsOfInterest={false}
        showsBuildings={false}
        rotateEnabled={false}
        onRegionChangeComplete={handleRegionChangeComplete}
      >
        {buildingData.map((location: Location, index: number) => (
          <React.Fragment key={`location-${index}`}>
            <Polygon
              key={`polygon-${index}`}
              coordinates={location.coordinates}
              holes={location.holes}
              fillColor={determineColour(location.type, is_visited(location.name))}
              strokeColor="rgba(0, 0, 0, 0)"
              strokeWidth={1}
              tappable={true}
              onPress={() => {
                console.log(location.name);
              }}
            />
            <Marker
              key={`marker-${index}`}
              coordinate={location.center}
              anchor={{ x: 0.5, y: 0.5 }}
            >
              <View className="items-center justify-center">
                {visibleLabels.has(location.name) ?
                  <Text className="text-xs font-bold text-black bg-white/80 px-1 py-0.5 rounded text-center min-w-[50px]">
                    {location.name}
                  </Text>
                  :
                  <View className="w-2 h-2 rounded-full bg-black-200 mb-0.5" />
                }
              </View>
            </Marker>
          </React.Fragment>
        ))}
      </MapView>
    </SafeAreaView>
  );
};

export default MapScreen;
