import { PointActivity } from '@/constants/pointActivity';
import buildingInfo from '@/assets/mapdata/buildingInfo.json';
import buildingData from '@/assets/mapdata/locations.json';
import {
  addCurrentUserBadges,
  addCurrentUserPoints,
  getCurrentUserVisitedLocations,
  setCurrentUserVisitedLocations,
} from '@/services/userService';
import { useFocusEffect } from '@react-navigation/native';
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import MapView, { LatLng, Polygon, Region } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import LocationData from '../../../constants/LocationData';
import { getBuildingImage } from '../../../utils/buildingImageMap';
import {
  clampRegion,
  determineColour,
  determineStrokeColor,
  EXPLORER_BADGE,
  is_visited,
  isPointInPolygon,
  UNSW_REGION,
} from '../../../utils/mapUtils';
import BuildingInfoModal from '../../components/BuildingInfoModal';
import ExplorePrompt from './ExplorePrompt';
import InfoModal from './InfoModal';
import MapScreenHeader from './MapScreenHeader';
import PermissionError from './PermissionError';
import ProgressBar from './ProgessBar';
import RewardModal from './RewardModal';
import UnlockButton from './UnlockButton';
import { useAlerts } from '@/hooks/useAlerts';

const MapScreen = () => {
  const mapRef = useRef<MapView>(null);
  const [, setUserLocation] = useState<LatLng | null>(null);
  const [currentBuilding, setCurrentBuilding] = useState<LocationData | null>(null);
  const locationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [canUnlock, setCanUnlock] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const isAnimatingRef = useRef(false);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [visited, setVisited] = useState<string[]>([]);
  const [overlappingBuildings, setOverlappingBuildings] = useState<LocationData[]>([]);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [locationPermissionGranted, setLocationPermissionGranted] = useState<boolean>(false);
  const [rewardData, setRewardData] = useState<{
    location: LocationData;
    points: number;
    isAllUnlocked?: boolean;
    basePoints?: number;
    bonusPoints?: number;
  } | null>(null);
  const [showBuildingInfoModal, setShowBuildingInfoModal] = useState(false);
  const [selectedBuildingInfo, setSelectedBuildingInfo] = useState<{
    name: string;
    faculty?: string | null;
    description?: string;
    image: string;
  } | null>(null);

  const { showError } = useAlerts();

  // Load visited locations from Firestore
  useEffect(() => {
    const loadVisitedLocations = async () => {
      try {
        const visitedLocations = await getCurrentUserVisitedLocations();
        setVisited(visitedLocations);
      } catch (error) {
        console.warn('Error loading visited locations:', error);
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

  // Select the best building from overlapping buildings when visited data changes
  useEffect(() => {
    if (overlappingBuildings.length > 0) {
      // Sort unvisited first but only when we have visited data
      const sortedBuildings = [...overlappingBuildings].sort((a, b) => {
        const aVisited = is_visited(a.name, visited);
        const bVisited = is_visited(b.name, visited);
        return aVisited === bVisited ? 0 : aVisited ? 1 : -1;
      });
      setCurrentBuilding(sortedBuildings[0]);
    }
  }, [overlappingBuildings, visited]);

  // Location tracking with proper cleanup when screen loses focus
  useFocusEffect(
    React.useCallback(() => {
      const startLocationTracking = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.warn('Permission to access location was denied');
          setLocationPermissionGranted(false);
          return; // Stop here - don't start polling
        }
        setLocationPermissionGranted(true);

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
            setUserLocation((prevLocation) => {
              if (
                prevLocation &&
                (Math.abs(newLocation.latitude - prevLocation.latitude) > 0.00001 ||
                  Math.abs(newLocation.longitude - prevLocation.longitude) > 0.00001)
              ) {
                checkUserInBuilding(newLocation);
                return newLocation;
              }
              return prevLocation;
            });
          } catch (error) {
            console.warn('Location polling error:', error);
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
    }, []),
  );

  // Check if user is inside any building
  const checkUserInBuilding = (userPos: LatLng) => {
    let insideBuildings = [];
    for (const building of buildingData) {
      if (isPointInPolygon(userPos, building.coordinates)) insideBuildings.push(building);
    }

    if (insideBuildings.length > 0) {
      // Store overlapping buildings
      // The useEffect will handle sorting and selection
      setOverlappingBuildings(insideBuildings);
    } else {
      // User isn't in any building
      setOverlappingBuildings([]);
      setCurrentBuilding(null);
      setCanUnlock(false);
    }
  };

  // 50 points awarded for unlocking a new building
  // 500 point bonus for unlocking all buildings + Christopher Colombo badge
  const applyRewards = async (location: LocationData) => {
    const basePoints = 50;
    const newVisitedCount = visited.length + 1; // +1 because we just unlocked a new building
    const totalBuildings = buildingData.length;

    let totalPoints = basePoints;
    let isAllUnlocked = false;

    // Check if this unlock completes all buildings
    if (newVisitedCount >= totalBuildings) {
      totalPoints += 500; // Bonus points for completing all buildings
      isAllUnlocked = true;
    }

    setRewardData({
      location,
      points: totalPoints,
      isAllUnlocked,
      basePoints,
      bonusPoints: isAllUnlocked ? 500 : 0,
    });
    setShowRewardModal(true);

    // Award points
    await addCurrentUserPoints(totalPoints, PointActivity.JourneyMap).catch(() => {
      showError('Failed to award points. Please try again later.');
    });

    // Award badge if all buildings unlocked
    if (isAllUnlocked) {
      await addCurrentUserBadges([EXPLORER_BADGE]).catch(() => {
        showError('Failed to award badge. Please try again later.');
      });
    }
  };

  const handleUnlockBuilding = () => {
    if (currentBuilding && canUnlock) {
      setCanUnlock(false);
      setCurrentUserVisitedLocations([...visited, currentBuilding.name])
        .then(() => {
          setVisited((prev) => [...prev, currentBuilding.name]);
          applyRewards(currentBuilding);
        })
        .catch(() => {
          showError('Failed to unlock building. Please try again later.');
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
      {locationPermissionGranted === false && <PermissionError />}

      <View className="relative flex-1">
        <MapView
          ref={mapRef}
          style={{ width: '100%', height: '100%' }}
          initialRegion={UNSW_REGION}
          rotateEnabled={false}
          onRegionChangeComplete={handleRegionChangeComplete}
          showsUserLocation={locationPermissionGranted === true}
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
                const info = buildingInfo.find((b) => b.name === location.name);
                if (info) {
                  const imageSource = getBuildingImage(info.image);
                  setSelectedBuildingInfo({ ...info, image: imageSource });
                  setShowBuildingInfoModal(true);
                }
              }}
            />
          ))}
        </MapView>

        {locationPermissionGranted === true && (
          <>
            <ProgressBar visited={visited} buildingData={buildingData} />
            {canUnlock ? (
              <UnlockButton
                currentBuilding={currentBuilding}
                handleUnlockBuilding={handleUnlockBuilding}
              />
            ) : (
              <ExplorePrompt isAllUnlocked={visited.length >= buildingData.length} />
            )}
          </>
        )}
      </View>
      <InfoModal showInfoModal={showInfoModal} setShowInfoModal={setShowInfoModal} />
      <BuildingInfoModal
        isOpen={showBuildingInfoModal}
        onClose={() => setShowBuildingInfoModal(false)}
        name={selectedBuildingInfo?.name ?? ''}
        faculty={selectedBuildingInfo?.faculty ?? ''}
        description={selectedBuildingInfo?.description ?? ''}
        image={selectedBuildingInfo?.image ?? ''}
      />
      <RewardModal
        showRewardModal={showRewardModal}
        setShowRewardModal={setShowRewardModal}
        rewardData={rewardData}
      />
    </SafeAreaView>
  );
};

export default MapScreen;
