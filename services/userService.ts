import { auth, firestore } from "@/firebaseConfig";
import { collection, doc, getDoc, getDocs, setDoc, Timestamp } from "firebase/firestore";
import { uploadUserAvatar } from "@/services/storageService";
import { format } from 'date-fns'
import { Reward } from "@/types/Reward";

/**
 * Retrieves the current user's name from Firestore.
 * 
 * @returns {Promise<string>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserName = async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return '';
  }

  return userDoc.data()?.name ?? '';
};

/**
 * Sets the current user's name in Firestore.
 * 
 * @param {string} name - The new name of the user.
 * @returns {Promise<void>} A promise that resolves when the new name is set.
 * @throws {Error} If the user is not authenticated or if there is an error setting the user document.
 */
export const setCurrentUserName = async (name: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  await setDoc(
    doc(firestore, "users", user.uid),
    { name },
    { merge: true }
  );
}

/**
 * Retrieves the current user's email from Firestore.
 * 
 * @returns {Promise<string>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserEmail = async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return '';
  }

  return userDoc.data()?.email ?? '';
};

/**
 * Retrieves the current user's College from Firestore.
 * 
 * @returns {Promise<string>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserCollege = async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return '';
  }

  return userDoc.data()?.college ?? '';
};

/**
 * Sets the current user's college in Firestore.
 * 
 * @param {string} namcollegee - The new college of the user.
 * @returns {Promise<void>} A promise that resolves when the new college is set.
 * @throws {Error} If the user is not authenticated or if there is an error setting the user document.
 */
export const setCurrentUserCollege = async (college: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  await setDoc(
    doc(firestore, "users", user.uid),
    { college },
    { merge: true }
  );
}

/**
 * Retrieves the current user's College from Firestore.
 * 
 * @returns {Promise<Reward[]>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserRewards = async (): Promise<Reward[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return [];
  }

  const data = userDoc.data();
  const rewardsData = data.rewards as {icon: number; value: string}[];

  const rewards: Reward[] = rewardsData.map((r) => ({
    icon: r.icon, // Later, you can map this number to a React component in the UI
    value: r.value,
  }));

  return rewards;
};

/**
 * Retrieves the current user's Points from Firestore.
 * 
 * @returns {Promise<string>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserPoints= async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return '';
  }

  return userDoc.data()?.points ?? '';
};

/**
 * Retrieves the current user's join date from Firestore.
 * 
 * @returns {Promise<string>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserJoinDate = async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return '';
  }

  const data = userDoc.data();
  const timestamp: Timestamp | undefined = data.join_date;

  if (!timestamp || !(timestamp instanceof Timestamp)) return '';

  const date = timestamp.toDate();

  return format(date, 'dd/MM/yyyy');
};

/**
 * Retrieves the current user's subscribed events from Firestore.
 * 
 * @returns {Promise<string[]>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserSubscribedEvents = async (): Promise<string[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return [];
  }

  return userDoc.data()?.events ?? [];
};

/**
 * Retrieves the current user's subscribed tasks from Firestore.
 * 
 * @returns {Promise<string[]>} A promise that resolves to an array of task IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserSubscribedTasks = async (): Promise<string[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return [];
  }

  return userDoc.data()?.tasks ?? [];
};

/**
 * Retrieves the current user's quest points from Firestore.
 * 
 * @returns {Promise<number>} A promise that resolves to the user's quest points.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserQuestPoints = async (): Promise<number> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return 0;
  }

  return userDoc.data()?.questPoints ?? 0;
};

/**
 * Retrieves the current user's avatar URL from Firestore.
 * 
 * @returns {Promise<string | null>} The avatar URL of the current user, or null if not found.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserAvatarUrl = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return null;
  }

  return userDoc.data()?.avatarUrl ?? null;
};

/**
 * Sets the current user's avatar URL in Firestore.
 * 
 * @param {string} url - The URL of the avatar image.
 * @returns {Promise<void>} A promise that resolves when the avatar URL is set.
 * @throws {Error} If the user is not authenticated or if there is an error setting the user document.
 */
export const setCurrentUserAvatarUrl = async (url: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in");
  }

  await setDoc(
    doc(firestore, "users", user.uid),
    { avatarUrl: url },
    { merge: true }
  );
}

/**
 * Updates the current user's avatar by uploading a new image and setting the avatar URL.
 * 
 * @param {Blob} blob - The Blob object representing the new avatar image.
 * @returns {Promise<string>} A promise that resolves when the avatar is updated.
 * @throws {Error} If there is an error uploading the avatar or setting the URL.
 */
export const updateUserAvatar = async (blob: Blob) => {
  const path = await uploadUserAvatar(blob);
  await setCurrentUserAvatarUrl(path);
  return path
}

export const getUserName = async (userId: any): Promise<string | null> => {
  return getDoc(doc(firestore, "users", userId))
    .then((doc) => {
      if (!doc.exists()) {
        throw new Error("User not found");
      }
      return doc.data().name ?? null;
    })
    .catch((error) => {
      console.error("Error getting user:", error);
      throw error;
    });
}

export const getUserAvatarUrl = async (userId: any): Promise<string | null> => {
  return getDoc(doc(firestore, "users", userId))
    .then((doc) => {
      if (!doc.exists()) {
        throw new Error("User not found");
      }
      return doc.data().avatarUrl ?? null;
    })
    .catch((error) => {
      console.error("Error getting user avatar URL:", error);
      throw error;
    });
}

export const getAllUsers = async (): Promise<string[]> => {
  try {
    const usersCollection = collection(firestore, "users");
    const querySnapshot = await getDocs(usersCollection);
    
    const userIds: string[] = [];
    querySnapshot.forEach((doc) => {
      userIds.push(doc.id);
    });
    
    return userIds;
  } catch (error) {
    console.error("Error getting all users:", error);
    throw error;
  }
}

export const searchUsersByName = async (searchQuery: string): Promise<string[]> => {
  console.log("Searching users by name:", searchQuery);
  try {
    const usersCollection = collection(firestore, "users");
    const querySnapshot = await getDocs(usersCollection);
    
    const matchingUserIds: string[] = [];
    
    // Get all users and filter client-side
    for (const doc of querySnapshot.docs) {
      const userData = doc.data();
      const userName = userData.name?.toLowerCase() || '';
      
      if (userName.includes(searchQuery.toLowerCase())) {
        matchingUserIds.push(doc.id);
      }
    }
    
    return matchingUserIds;
  } catch (error) {
    console.error("Error searching users by name:", error);
    throw error;
  }
};
