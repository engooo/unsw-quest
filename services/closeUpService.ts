import { getDownloadURL, ref } from 'firebase/storage';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { storage, firestore, auth } from '../firebaseConfig';
import { LatLng } from 'react-native-maps';
import { get } from 'firebase/database';

/**
 * Get the download URL for a close-up image from Firebase Storage
 * @param locationId - The ID of the location
 * @param zoomLevel - The zoom level (1, 2, or 3)
 * @returns Promise<string> - The download URL for the image
 */
export const getCloseUpImageUrl = async (locationId: string, zoomLevel: number): Promise<string> => {
  try {
    const imagePath = `closeUpImages/${locationId}/${zoomLevel}.png`;
    const imageRef = ref(storage, imagePath);
    const downloadURL = await getDownloadURL(imageRef);
    return downloadURL;
  } catch (error) {
    console.error('Error getting close-up image URL:', error);
    throw new Error(`Failed to get image for location ${locationId} at zoom level ${zoomLevel}`);
  }
};

/**
 * Get user's current location and zoom level from Firestore
 * @returns Promise<{currLocation: string, zoomLevel: number, isCompleted?: boolean, results?: any} | null> - User's close-up game state
 */
export const getUserCloseUpStats = async (): Promise<{ 
  currLocation: string, 
  lastRoundId: string, 
  zoomLevel: number,
  isCompleted?: boolean,
  results?: {
    guessLocation: { latitude: number; longitude: number };
    actualLocation: { latitude: number; longitude: number };
    distance: number;
    pointsEarned: number;
  }
} | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  try {
    const userStatsRef = doc(firestore, 'closeUpUsers', user.uid);
    const userStatsDoc = await getDoc(userStatsRef);
    const userStats = userStatsDoc.data();

    if (userStats) {
      return {
        currLocation: userStats.currLocation,
        lastRoundId: userStats.lastRoundId,
        zoomLevel: userStats.zoomLevel,
        isCompleted: userStats.isCompleted || false,
        results: userStats.results || null
      };
    } else {
      return null;
    }
  } catch (error) {
    throw new Error(`Failed to get close-up stats for user ${user.uid}`);
  }
};

/**
 * Retrieves the close-up game configuration from Firestore.
 * @returns Promise<{ currentRound: Date, roundLength: number }>
 * @throws Error if config is missing or fields are invalid
 */
export const getCloseUpConfig = async (): Promise<{ roundEnd: Date, roundId: string, maxPoints: number, penalty: number }> => {
  try {
    const closeUpConfigRef = doc(firestore, 'closeUp', 'config');
    const closeUpConfigDoc = await getDoc(closeUpConfigRef);

    if (!closeUpConfigDoc.exists()) {
      throw new Error('Close-up config document does not exist.');
    }

    const closeUpConfig = closeUpConfigDoc.data();

    if (
      !closeUpConfig ||
      !closeUpConfig.roundEnd ||
      !closeUpConfig.roundId
    ) {
      throw new Error('Close-up config is missing required fields.');
    }

    return {
      roundEnd: closeUpConfig.roundEnd.toDate(),
      roundId: closeUpConfig.roundId,
      maxPoints: closeUpConfig.maxPoints,
      penalty: closeUpConfig.penalty,
    };
  } catch (error) {
    console.error('Error retrieving close-up config:', error);
    throw new Error('Failed to retrieve close-up config.');
  }
};

const getRandomLocation = (prevLocation: string | undefined) => {
  return 'lib-lawn-1'
}

export const newUserCloseUpRound = async (prevLocation: string | undefined, newRoundId: string): Promise<{
  currLocation: string, 
  lastRoundId: string, 
  zoomLevel: number,
  isCompleted?: boolean,
  results?: {
    guessLocation: { latitude: number; longitude: number };
    actualLocation: { latitude: number; longitude: number };
    distance: number;
    pointsEarned: number;
  }
}> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }
  
  const newLocation = getRandomLocation(prevLocation);
  const userStatsRef = doc(firestore, 'closeUpUsers', user.uid);
  
  const newStats = {
    currLocation: newLocation,
    lastRoundId: newRoundId,
    zoomLevel: 1,
    isCompleted: false,
  };
  
  await setDoc(userStatsRef, newStats, { merge: true });
  return newStats;
};

/**
 * Update user's zoom level in Firestore
 * @param newZoomLevel - The new zoom level (1, 2, or 3)
 * @returns Promise<void>
 */
export const updateUserZoomLevel = async (newZoomLevel: number): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  try {
    const userStatsRef = doc(firestore, 'closeUpUsers', user.uid);
    await updateDoc(userStatsRef, {
      zoomLevel: newZoomLevel
    });
  } catch (error) {
    console.error('Error updating zoom level:', error);
    throw new Error(`Failed to update zoom level for user ${user.uid}`);
  }
};

export const getUserCurrLocationCoords = async (): Promise<LatLng> => {
  const stats = await getUserCloseUpStats();
  const location = stats?.currLocation
  if (!location) throw Error('User has no current location')

  const locationRef = doc(firestore, 'closeUpLocations', location)
  const locationDoc = await getDoc(locationRef);

  if (!locationDoc.exists()) {
    throw new Error('location does not exist.');
  }

  const locationData = locationDoc.data();
  const coordinates = {
    latitude: locationData.latitude,
    longitude: locationData.longitude
  }
  return coordinates
}

export const calculateGuessPoints = async (meters: number): Promise<number> => {
  const userStats = await getUserCloseUpStats();
  if (!userStats) throw new Error('User stats not found');
  const zoomLevel = userStats.zoomLevel;

  const config = await getCloseUpConfig();
  const { maxPoints, penalty } = config;

  // Value can be adjusted
  const maxDistance = 1000;

  // If meters >= maxDistance, multiplier is 0
  // If meters <= 0, multiplier is 1
  const multiplier = Math.max(0, 1 - meters / maxDistance);

  // Points available for this zoom level
  const availablePoints = Math.max(0, maxPoints - (zoomLevel - 1) * penalty);

  // Final points, rounded to nearest integer
  return Math.round(availablePoints * multiplier);
}

/**
 * Save the user's guess results and mark round as completed
 * @param results - The guess results containing location data, distance, and points
 * @returns Promise<void>
 */
export const saveUserCloseUpResults = async (results: {
  guessLocation: { latitude: number; longitude: number };
  actualLocation: { latitude: number; longitude: number };
  distance: number;
  pointsEarned: number;
}): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  try {
    const userStatsRef = doc(firestore, 'closeUpUsers', user.uid);
    await updateDoc(userStatsRef, {
      isCompleted: true,
      results: {
        guessLocation: results.guessLocation,
        actualLocation: results.actualLocation,
        distance: results.distance,
        pointsEarned: results.pointsEarned,
      }
    });
  } catch (error) {
    console.error('Error saving close-up results:', error);
    throw new Error(`Failed to save results for user ${user.uid}`);
  }
};