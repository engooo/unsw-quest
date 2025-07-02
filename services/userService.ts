import { auth, firestore } from "@/firebaseConfig";
import { doc, getDoc, setDoc, collection, getDocs } from "firebase/firestore";
import { uploadUserAvatar } from "@/services/storageService";
import { Task } from "@/types/Task";
import { SubscribedQuestChallenge } from "@/types/QuestChallenge";
import { getQuestChallenge } from "./questChallengeService";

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
 * Retrieves the current user's individual tasks from Firestore,
 * and injects an `id` property into each Task.
 * 
 * @returns {Promise<Task[]>} A promise that resolves to an array of Task objects.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the tasks.
 */
export const getCurrentUserIndividualTasks = async (): Promise<Task[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const tasksCol = collection(firestore, "users", user.uid, "tasks");
  const snapshot = await getDocs(tasksCol);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<Task, "id">),
  }));
};

/**
 * Retrieves the current user's subscribed quest challenges from Firestore,
 * and injects an `id` property into each SubscribedQuestChallenge.
 * 
 * @returns {Promise<SubscribedQuestChallenge[]>} A promise that resolves to an array of SubscribedQuestChallenge objects.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the quest challenges.
 */
export const getCurrentUserSubscribedQuestChallenges = async (): Promise<SubscribedQuestChallenge[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const qcCol = collection(firestore, "users", user.uid, "questChallenges");
  const snapshot = await getDocs(qcCol);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<SubscribedQuestChallenge, "id">),
  }));
};

/**
 * Subscribes the current user to a quest challenge.
 * 
 * @param {string} questId - The ID of the quest challenge to subscribe to.
 * @returns {Promise<void>}
 * @throws {Error} If the user is not authenticated or if there is an error subscribing to the quest challenge.
 */
export const subscribUserToQuestChallenge = async (questId: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  await setDoc(
    doc(firestore, "users", user.uid, "questChallenges", questId),
    {completed: false }
  );
}

/**
 * Retrieves all tasks for the current user, including individual tasks and subscribed quest challenges.
 * 
 * @returns {Promise<Task[]>} A promise that resolves to an array of Task objects, sorted by due date.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the tasks.
 */
export const getCurrentUserAllTasks = async (): Promise<Task[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const tasksCol = collection(firestore, "users", user.uid, "tasks");
  const tasksSnap = await getDocs(tasksCol);
  const individualTasks: Task[] = tasksSnap.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<Task, "id">),
  }));

  const qcCol = collection(firestore, "users", user.uid, "questChallenges");
  const qcSnap = await getDocs(qcCol);
  const subs = qcSnap.docs.map(doc => ({ id: doc.id, ...(doc.data() as Omit<SubscribedQuestChallenge, "id">) }));

  /* We take the IDs from the subscribed quest challenges
   * and fetch the full Task objects for each one, mapping `completed`
   * into the Task’s `complete` flag, and dropping anything null.
   */
  const questTasks = (
    await Promise.all(
      subs.map(async ref => {
        const qc = await getQuestChallenge(ref.id);
        return qc
          ? { ...qc, complete: ref.completed ?? false }
          : null;
      })
    )
  ).filter((t) => t !== null) as Task[];

  return [...individualTasks, ...questTasks].sort(
    (a, b) =>
      Number(a.dueDate?.toMillis() ?? 0) - Number(b.dueDate?.toMillis() ?? 0)
  );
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