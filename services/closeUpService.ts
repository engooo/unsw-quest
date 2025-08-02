import { getDownloadURL, ref } from 'firebase/storage';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { storage, firestore, auth } from '../firebaseConfig';

/**
 * Get the download URL for a close-up image from Firebase Storage
 * @param locationId - The ID of the location
 * @param zoomLevel - The zoom level (1, 2, or 3)
 * @returns Promise<string> - The download URL for the image
 */
export const getCloseUpImageUrl = async (locationId: string, zoomLevel: 1 | 2 | 3): Promise<string> => {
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
 * @returns Promise<{currLocation: string, zoomLevel: number} | null> - User's close-up game state
 */
export const getUserCloseUpStats = async (): Promise<{ currLocation: string, zoomLevel: 1 | 2 | 3 } | null> => {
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
        zoomLevel: userStats.zoomLevel
      };
    } else {
      return null;
    }
  } catch (error) {
    throw new Error(`Failed to get close-up stats for user ${user.uid}`);
  }
};