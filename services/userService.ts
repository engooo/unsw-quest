import { auth, firestore } from "@/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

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