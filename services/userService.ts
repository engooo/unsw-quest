import { auth, firestore } from "@/firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { uploadUserAvatar } from "@/services/storageService";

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
 * @param {string} path - The path to the avatar image in Firebase Storage.
 * @returns {Promise<void>} A promise that resolves when the avatar URL is set.
 * @throws {Error} If the user is not authenticated or if there is an error setting the user document.
 */
export const setCurrentUserAvatarUrl = async (path: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in");
  }

  await setDoc(
    doc(firestore, "users", user.uid),
    { avatarPath: path },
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