import { auth, firestore } from "@/firebaseConfig";
import { doc, getDoc, setDoc, Timestamp } from "firebase/firestore";
import { uploadUserAvatar } from "@/services/storageService";
import { Task } from "@/types/Task";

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
 * @returns {Promise<Task[]>} A promise that resolves to an array of task IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserSubscribedTasks = async (): Promise<Task[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return [];
  }
  const data = userDoc.data();
  const tasksRaw = data?.tasks ?? [];

  const tasks: Task[] = tasksRaw.map((task: any) => ({
    ...task,
    timestamp: task.timestamp instanceof Timestamp ? task.timestamp.toDate() : new Date(task.timestamp),
  }));

  return tasks;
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
 * @returns {Promise<void>} A promise that resolves when the avatar is updated.
 * @throws {Error} If there is an error uploading the avatar or setting the URL.
 */
export const updateUserAvatar = async (blob: Blob) => {
  const path = await uploadUserAvatar(blob);
  await setCurrentUserAvatarUrl(path);
}