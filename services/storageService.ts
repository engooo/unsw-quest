import { getStorage, ref, uploadBytes } from 'firebase/storage';
import { auth } from '@/firebaseConfig';

/**
 * Uploads a user avatar to Firebase Storage.
 *
 * @param {Blob} file - The Blob object representing the avatar image to upload.
 * @returns {Promise<string>} The URL of the uploaded avatar.
 * @throws {Error} If the user is not authenticated or if the upload fails.
 */
export const uploadUserAvatar = async (file: Blob): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  const storage = getStorage();
  const storageRef = ref(storage, `avatars/${user.uid}`);

  await uploadBytes(storageRef, file);

  return `https://firebasestorage.googleapis.com/v0/b/${storageRef.bucket}/o/${encodeURIComponent(storageRef.fullPath)}?alt=media`;
};

/**
 *  Converts an image URI to a Blob object.
 *
 * @param uri - The URI of the image to convert to a Blob.
 * @returns {Promise<Blob>} A promise that resolves to a Blob object representing the image.
 * @throws {Error} If the fetch operation fails.
 */
export const getBlobFromUri = async (uri: string): Promise<Blob> => {
  const response = await fetch(uri);
  if (!response.ok) {
    throw new Error(`Failed to fetch image from ${uri}`);
  }
  return await response.blob();
};

/**
 *  Uploads a Blob to Firebase Storage.
 *
 * @param storagePath - The path in Firebase Storage where the blob will be uploaded.
 * @param blob - The Blob object to upload.
 * @throws {Error} If the upload fails.
 * @returns {Promise<string>} A promise that resolves to the URL of the uploaded blob.
 */
export const uploadBlobToStorage = async (storagePath: string, blob: Blob): Promise<string> => {
  const storage = getStorage();
  const storageRef = ref(storage, `${storagePath}`);

  await uploadBytes(storageRef, blob);

  return `https://firebasestorage.googleapis.com/v0/b/${storageRef.bucket}/o/${encodeURIComponent(storageRef.fullPath)}?alt=media`;
};
