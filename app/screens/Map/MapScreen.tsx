import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { LatLng, Marker, Overlay, Polygon, Region } from 'react-native-maps';
import { useRef, useState } from 'react';
import { View } from 'react-native';
import React from 'react';

const buildingData = require('@/mapdata/locations.json');
const buildingInfo = require('@/mapdata/buildingInfo.json');

interface Location {
  coordinates: LatLng[];
  holes: LatLng[][];
  name: string;
  type: string;
  center: LatLng;
}

const determineColour = (type: string, visited: boolean): string => {
  if (visited == false) return "rgba(75, 75, 75, 0.6)"

  switch (type) {
    case "building":
      return `rgba(142, 209, 240, 0.8)`
    case "grass":
      return `rgba(80, 210, 135, 0.8)`
    default:
      return `rgba(218, 81, 95, 0.8)` // Red for oh no!
  }
}

const is_visited = (location: string) => {
  return true
}

const UNSW_BOUNDS = {
  north: -33.9138,
  south: -33.9205,
  east: 151.2357,
  west: 151.2249,
  minDelta: 0,      // min zoom
  maxDelta: 0.01    // max zoom out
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

const MapScreen = () => {
  const mapRef = useRef<MapView>(null);

  const handleRegionChangeComplete = (newRegion: Region) => {
    const clamped = clampRegion(newRegion);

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
          latitude: -33.917347,  // this is UNSW
          longitude: 151.231267,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        // showsPointsOfInterest={false}
        showsBuildings={false}
        rotateEnabled={false} // often when rotating the camera, the clamping functionality freaks out and changes back to north facing. to avoid this (temp fix) we disable rotation.
        onRegionChangeComplete={handleRegionChangeComplete}

      >
        {buildingData.map((location: Location, index: number) => (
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
        ))}
      </MapView>
    </SafeAreaView >
  );
};

export default MapScreen;