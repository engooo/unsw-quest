import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { LatLng, Polygon, Region } from 'react-native-maps';
import { use, useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';
import React from 'react';
import { View, TouchableOpacity, Modal } from 'react-native';
import * as turf from '@turf/turf';
import { Heading } from '@/components/ui/heading';
import { Info, ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { getCurrentUserVisitedLocations, setCurrentUserVisitedLocations } from '@/services/userService';

import buildingData from '@/mapdata/locations.json';

interface Location {
  coordinates: LatLng[];
  holes: LatLng[][];
  name: string;
  type: string;
  center: LatLng;
}

// Function to check if a point is inside a polygon using Turf.js
const isPointInPolygon = (point: LatLng, polygon: LatLng[]): boolean => {
  try {
    // Convert LatLng array to GeoJSON coordinates format [longitude, latitude]
    const polygonCoords = polygon.map(coord => [coord.longitude, coord.latitude]);
    // Close the polygon by adding the first point at the end if it's not already closed
    if (polygonCoords[0][0] !== polygonCoords[polygonCoords.length - 1][0] ||
      polygonCoords[0][1] !== polygonCoords[polygonCoords.length - 1][1]) {
      polygonCoords.push(polygonCoords[0]);
    }

    const turfPoint = turf.point([point.longitude, point.latitude]);
    const turfPolygon = turf.polygon([polygonCoords]);

    return turf.booleanPointInPolygon(turfPoint, turfPolygon);
  } catch (error) {
    console.warn('Error checking point in polygon:', error);
    return false;
  }
};

const determineColour = (type: string, visited: boolean): string => {
  if (visited === false) return "rgba(75, 75, 75, 0.6)"

  switch (type) {
    case "building":
      return `rgba(142, 209, 240, 0.8)`
    case "grass":
      return `rgba(80, 210, 135, 0.8)`
    default:
      return `rgba(218, 81, 95, 0.8)` // Red for oh no!
  }
}

const determineStrokeColor = (location: Location, currentBuilding: Location | null, visited: string[]): string => {
  if (currentBuilding?.name === location.name) {
    if (is_visited(location.name, visited)) {
      return "rgba(0, 52, 9, 1)";
    } else {
      return "rgba(143, 0, 148, 1)";
    }
  } else {
    return "rgba(0, 0, 0, 0)";
  }
};

const is_visited = (location: string, visited: string[]) => {
  return visited.includes(location);
}

const UNSW_BOUNDS = {
  north: -33.9138,
  south: -33.9205,
  east: 151.2357,
  west: 151.2249,
  minDelta: 0,   // min zoom (prevents zooming in too far)
  maxDelta: 0.01     // max zoom out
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
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [currentBuilding, setCurrentBuilding] = useState<Location | null>(null);
  const locationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [canUnlock, setCanUnlock] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const isAnimatingRef = useRef(false);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [visited, setVisited] = useState<string[]>([])

  // Load visited locations from Firestore
  useEffect(() => {
    const loadVisitedLocations = async () => {
      try {
        const visitedLocations = await getCurrentUserVisitedLocations();
        setVisited(visitedLocations);
        console.log(visitedLocations);
      } catch (error) {
        console.error('Error loading visited locations:', error);
      }
    };

    loadVisitedLocations();
  }, []);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Permission to access location was denied');
        return;
      }

      // Get initial location
      const location = await Location.getCurrentPositionAsync({});
      console.log('Initial location:', location.coords);
      const initialLocation = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
      setUserLocation(initialLocation);
      checkUserInBuilding(initialLocation);

      // Poll location as it works for both simulator and real device
      const interval = setInterval(async () => {
        try {
          const currentLocation = await Location.getCurrentPositionAsync({});
          const newLocation = {
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
          };

          // Only update if location actually changed
          setUserLocation(prevLocation => {
            if (prevLocation &&
              (Math.abs(newLocation.latitude - prevLocation.latitude) > 0.00001 ||
                Math.abs(newLocation.longitude - prevLocation.longitude) > 0.00001)) {
              console.log('Location update:', newLocation);
              checkUserInBuilding(newLocation);
              return newLocation;
            }
            return prevLocation;
          });
        } catch (error) {
          console.log('Location polling error:', error);
        }
      }, 2000);

      locationIntervalRef.current = interval;
    })();

    return () => {
      if (locationIntervalRef.current) {
        console.log('Cleaning up location polling');
        clearInterval(locationIntervalRef.current);
        locationIntervalRef.current = null;
      }
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
        animationTimeoutRef.current = null;
      }
    };
  }, [visited]);

  // Check if user is inside any building
  const checkUserInBuilding = (userPos: LatLng) => {
    console.log('Checking user position:', userPos);

    for (const building of buildingData) {
      const isInside = isPointInPolygon(userPos, building.coordinates);
      if (isInside) {
        setCurrentBuilding(building);
        setCanUnlock(!is_visited(building.name, visited))
        console.log(`User is inside building: ${building.name}`);
        // Buildings may overlap, return on the first one
        return
      }
    }

    console.log('User is not inside any building');
    setCurrentBuilding(null);
  };

  const handleUnlockBuilding = () => {
    if (currentBuilding) {
      console.log(`Unlocking building: ${currentBuilding.name}`);
      setCurrentUserVisitedLocations([...visited, currentBuilding.name])
        .then(() => {
          console.log(`Building ${currentBuilding.name} unlocked!`);
          setVisited(prev => [...prev, currentBuilding.name]);
          setCanUnlock(false);
        });
    }
  };

  const handleRegionChangeComplete = (newRegion: Region) => {
    // Skip if we're currently animating to avoid infinite loops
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
      
      // Reset the animation flag after a delay
      animationTimeoutRef.current = setTimeout(() => {
        isAnimatingRef.current = false;
      }, 500);
    }
  };

  return (
    <SafeAreaView className="flex-1">
      {/* Header with Back Button, Centered Title and Info Button */}
      <View className="flex-row items-center justify-between p-4 bg-white">
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center"
        >
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>

        {/* Centered Title */}
        <View className="flex-1 items-center">
          <Heading className="text-2xl font-bold text-gray-800">
            Journey Map
          </Heading>
          <Text className="text-sm text-gray-600 mt-1">
            Explore UNSW Campus
          </Text>
        </View>

        {/* Info Button */}
        <TouchableOpacity
          onPress={() => setShowInfoModal(true)}
          className="w-10 h-10 rounded-full items-center justify-center"
        >
          <Info size={30} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <View className="relative flex-1">
        <MapView
          ref={mapRef}
          style={{ width: '100%', height: '100%' }}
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
          showsUserLocation={true}
        >
          {buildingData.map((location: Location, index: number) => (
            <Polygon
              key={`polygon-${index}`}
              coordinates={location.coordinates}
              holes={location.holes}
              fillColor={determineColour(location.type, is_visited(location.name, visited))}
              strokeColor={determineStrokeColor(location, currentBuilding, visited)}
              strokeWidth={2}
              tappable={true}
              onPress={() => {
                console.log(location.name);
              }}
            />
          ))}
        </MapView>

        {canUnlock ?
          <View className="absolute bottom-20 left-4 right-4">
            <TouchableOpacity
              onPress={handleUnlockBuilding}
              className="bg-blue-500 px-6 py-3 rounded-lg shadow-lg"
            >
              <Text className="text-white text-center font-bold text-lg">
                🔓 Unlock {currentBuilding?.name}
              </Text>
            </TouchableOpacity>
          </View>
          :
          <View className="absolute bottom-20 left-4 right-4">
            <View className="bg-gray-800 px-6 py-3 rounded-lg shadow-lg opacity-90">
              <Text className="text-gray-200 text-center font-bold text-lg">
                🔒 Move around to discover locations!
              </Text>
            </View>
          </View>
        }
      </View>

      {/* Info Modal */}
      <Modal
        visible={showInfoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowInfoModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center px-4">
          <View className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <View className="flex-row items-center justify-between mb-4">
              <Heading className="text-xl font-bold text-gray-800">
                How it works
              </Heading>
              <TouchableOpacity
                onPress={() => setShowInfoModal(false)}
                className="w-8 h-8 items-center justify-center"
              >
                <Text className="text-2xl text-gray-500">×</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-gray-600 text-base leading-6 mb-4">
              📍 Your location is tracked automatically as you move around campus.
            </Text>
            <Text className="text-gray-600 text-base leading-6 mb-4">
              🏢 When you're inside a building, an "Unlock" button will appear. Tap it to discover new places and earn rewards!
            </Text>
            <TouchableOpacity
              onPress={() => setShowInfoModal(false)}
              className="bg-blue-500 rounded-lg py-3 px-6 items-center"
            >
              <Text className="text-white font-semibold">Got it!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView >
  );
};

export default MapScreen;