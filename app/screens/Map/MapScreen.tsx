import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { LatLng, Polygon, Region } from 'react-native-maps';
import { useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';
import React from 'react';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  getCurrentUserVisitedLocations,
  setCurrentUserVisitedLocations
} from '@/services/userService';
import LocationData from './LocationData';
import {
  clampRegion,
  determineColour,
  determineStrokeColor,
  is_visited,
  isPointInPolygon,
  UNSW_REGION
} from './mapUtils';
import InfoModal from './InfoModal';
import MapScreenHeader from './MapScreenHeader';
import UnlockButton from './UnlockButton';
import ExplorePrompt from './ExplorePrompt';

import buildingData from '@/mapdata/locations.json';

const MapScreen = () => {
  const mapRef = useRef<MapView>(null);
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [currentBuilding, setCurrentBuilding] = useState<LocationData | null>(null);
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
      } catch (error) {
        console.error('Error loading visited locations:', error);
      }
    };

    loadVisitedLocations();
  }, []);

  // Re-check unlock status when visited locations change
  useEffect(() => {
    if (currentBuilding) {
      setCanUnlock(!is_visited(currentBuilding.name, visited));
    }
  }, [visited, currentBuilding]);

  // Location tracking with proper cleanup when screen loses focus
  useFocusEffect(
    React.useCallback(() => {
      const startLocationTracking = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.warn('Permission to access location was denied');
          return;
        }

        // Get initial location
        const location = await Location.getCurrentPositionAsync({});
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
                checkUserInBuilding(newLocation);
                return newLocation;
              }
              return prevLocation;
            });
          } catch (error) {
            console.error('Location polling error:', error);
          }
        }, 2000);

        locationIntervalRef.current = interval;
      };

      startLocationTracking();

      // Cleanup function that runs when screen loses focus
      return () => {
        if (locationIntervalRef.current) {
          clearInterval(locationIntervalRef.current);
          locationIntervalRef.current = null;
        }
        if (animationTimeoutRef.current) {
          clearTimeout(animationTimeoutRef.current);
          animationTimeoutRef.current = null;
        }
      };
    }, [])
  );

  // Check if user is inside any building
  const checkUserInBuilding = (userPos: LatLng) => {
    for (const building of buildingData) {
      const isInside = isPointInPolygon(userPos, building.coordinates);
      if (isInside) {
        setCurrentBuilding(building);
        setCanUnlock(!is_visited(building.name, visited))
        // Buildings may overlap, return on the first one
        return
      }
    }
    // User isnt in a building
    setCurrentBuilding(null);
  };

  // 50 points awarded for unlocking a new building
  // 1000 point bonus for unlocking all buildings
  const determineRewards = (location: LocationData) => {
    alert(`You have unlocked ${location.name}! Here's 50 points!`);

    if (visited.length === 3) {
      alert('Congratulations! You have unlocked every location at UNSW!\nYou have earned the Explored Badge and 1000 points!');
    }
  }

  const handleUnlockBuilding = () => {
    if (currentBuilding && canUnlock) {
      setCanUnlock(false);
      setCurrentUserVisitedLocations([...visited, currentBuilding.name])
        .then(() => {
          setVisited(prev => [...prev, currentBuilding.name]);
          determineRewards(currentBuilding);
        }).catch(() => {
          alert('Failed to unlock building. Please try again later.');
          setCanUnlock(true);
        });
    }
  };

  const handleRegionChangeComplete = (newRegion: Region) => {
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

  return (
    <SafeAreaView className="flex-1">
      <MapScreenHeader setShowInfoModal={setShowInfoModal} />
      <View className="relative flex-1">
        <MapView
          ref={mapRef}
          style={{ width: '100%', height: '100%' }}
          initialRegion={UNSW_REGION}
          rotateEnabled={false}
          onRegionChangeComplete={handleRegionChangeComplete}
          showsUserLocation={true}
        >
          {buildingData.map((location: LocationData, index: number) => (
            <Polygon
              key={`polygon-${index}`}
              coordinates={location.coordinates}
              holes={location.holes}
              fillColor={determineColour(location, visited)}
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
          <UnlockButton
            currentBuilding={currentBuilding}
            handleUnlockBuilding={handleUnlockBuilding}
          />
          :
          <ExplorePrompt />
        }
      </View>
      <InfoModal
        showInfoModal={showInfoModal}
        setShowInfoModal={setShowInfoModal}
      />
    </SafeAreaView >
  );
};

export default MapScreen;