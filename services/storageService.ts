import { getStorage, ref, uploadBytes } from "firebase/storage";
import { auth } from "@/firebaseConfig";

// TODO: add storage rules to allow only authenticated users to upload avatars in firebase

/**
 * Uploads a user avatar to Firebase Storage.
 * 
 * @param {File} file - The file object representing the avatar image.
 * @returns {Promise<string>} The URL of the uploaded avatar.
 * @throws {Error} If the user is not authenticated or if the upload fails.
 */
export const uploadUserAvatar = async (file: File): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const storage = getStorage();
  const storageRef = ref(storage, `avatars/${user.uid}`);
  
  await uploadBytes(storageRef, file);
  
  return `https://firebasestorage.googleapis.com/v0/b/${storageRef.bucket}/o/${encodeURIComponent(storageRef.fullPath)}?alt=media`;
}