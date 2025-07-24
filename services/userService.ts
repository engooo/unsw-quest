import { auth, firestore } from "@/firebaseConfig";
import { uploadUserAvatar } from "@/services/storageService";
import { Badge } from "@/types/Badge";
import { SubscribedQuestChallenge } from "@/types/QuestChallenge";
import { Task } from "@/types/Task";
import { User } from "@/types/User";
import { format } from 'date-fns';
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, setDoc, Timestamp, updateDoc } from "firebase/firestore";
import { getUserFromAllTimePointsLeaderboard } from "./leaderboardService";
import { getQuestChallenge } from "./questChallengeService";

/**
 * Retrieves the current user's ID from Firebase Authentication.
 * @returns {Promise<string>} A promise that resolves to the current user's ID.
 * @throws {Error} If the user is not authenticated.
 */
export const getUserId = async (): Promise<string> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }
  return user.uid;
}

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
 * @returns {Promise<Badge[]>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserBadges = async (): Promise<Badge[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return [];
  }

  const data = userDoc.data();
  return data?.badges ?? [];
};

/**
 * Retrieves the current user's Points from Firestore.
 * 
 * @returns {Promise<string>} A promise that resolves to an array of event IDs the user is subscribed to.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserPoints = async (): Promise<string> => {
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
 * Marks a user's individual task as complete in Firestore.
 * 
 * @param {string} taskId - The ID of the task to mark as complete.
 * @returns {Promise<void>} A promise that resolves when the task is marked as complete.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving or updating the user document.
 */
export const completeUserIndividualTask = async (taskId: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userDocRef = doc(firestore, "users", user.uid);
  const userDoc = await getDoc(userDocRef);

  if (!userDoc.exists()) {
    console.warn(`User document for user ${user.uid} not found.`);
    return;
  }

  const individualTaskRef = doc(firestore, "users", user.uid, "tasks", taskId);
  const individualTaskDoc = await getDoc(individualTaskRef);

  if (individualTaskDoc.exists()) {
    await updateDoc(individualTaskRef, {
      complete: true,
      completedDate: Timestamp.fromDate(new Date())
    });
    return;
  }

  const questChallengeRef = doc(firestore, "users", user.uid, "questChallenges", taskId);
  const questChallengeDoc = await getDoc(questChallengeRef);

  if (questChallengeDoc.exists()) {
    await updateDoc(questChallengeRef, { completed: true });
    return;
  }

  console.warn(`Task with id ${taskId} not found for user ${user.uid} in 'tasks' or 'questChallenges' subcollections.`);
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
    { completed: false }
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

  const sharedTasksCol = collection(firestore, "sharedTasks");
  const sharedTasksSnap = await getDocs(sharedTasksCol);
  const sharedTasks: Task[] = sharedTasksSnap.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<Task, "id">),
  })).filter(task => task.participants?.includes(user.uid));

  return [...individualTasks, ...questTasks, ...sharedTasks].sort(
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

  return getUserFromAllTimePointsLeaderboard(user.uid);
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

/**
 * Retrieves all user IDs from Firestore.
 * @returns {Promise<string[]>} A promise that resolves to an array of user IDs.
 */
export const getAllUserIds = async (): Promise<string[]> => {
  const users = await getAllUsers();
  return users.map(user => user.id);
};

/**
 * Retrieves all users from Firestore.
 * @returns {Promise<User[]>} A promise that resolves to an array of User objects.
 */
export const getAllUsers = async (): Promise<User[]> => {
  try {
    const usersCollection = collection(firestore, "users");
    const querySnapshot = await getDocs(usersCollection);
    const users: User[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as Omit<User, "id">;
      users.push({ id: doc.id, ...data });
    });
    return users;
  } catch (error) {
    console.error("Error getting all users:", error);
    throw error;
  }
};

export const searchUsersByName = async (searchQuery: string): Promise<string[]> => {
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

/**
 * Creates a points event for the current user.
 * 
 * @param {number} points - The number of points for the event.
 * @param {number} activity - THe activity that the points were gained from
 * @returns {Promise<void>}
 * @throws {Error} If the user is not authenticated.
 */
export const addCurrentUserPoints = async (points: number, activity: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const college = await getCurrentUserCollege();

  const pointsEventsCollectionRef = collection(firestore, "pointsEvents");
  await addDoc(pointsEventsCollectionRef, {
    uid: user.uid,
    points: points,
    college: college,
    activity: activity,
  });
};

/**
 * Adds badges to the current user's account.
 * 
  * @param {Badge[]} badges - An array of badges to add to the user's account.
  * @returns {Promise<void>}
 * @throws {Error} If the user is not authenticated or if there is an error updating the user document.
 */
export const addCurrentUserBadges = async (badges: Badge[]) => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userDocRef = doc(firestore, "users", user.uid);
  const userDoc = await getDoc(userDocRef);

  if (!userDoc.exists()) {
    console.warn(`User document for user ${user.uid} not found.`);
    return;
  }

  const currentBadges = userDoc.data()?.badges ?? [];
  const updatedBadges = [...new Set([...currentBadges, ...badges])];
  await updateDoc(userDocRef, { badges: updatedBadges });
};

/**
 * Adds a task to the current user's subscribed tasks in Firestore.
 * 
 * @param {Task} taskData - The task data to be added.
 * @returns {Promise<void>} A promise that resolves when the task is added.
 * @throws {Error} If the user is not authenticated or if there is an error updating the user document.   
 */
export const addTaskForCurrentUser = async (
  taskData: Omit<Task, "id">
): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in");
  }

  const tasksCollectionRef = collection(firestore, "users", user.uid, "tasks");
  const formattedTask = {
    ...taskData,
    complete: false,
    dueDate: taskData.dueDate ?? Timestamp.fromDate(new Date()),
  };

  await addDoc(tasksCollectionRef, formattedTask);
};


/**
 * Retrieves the current user's visited locations from Firestore.
 * 
 * @returns {Promise<string[]>} A promise that resolves to an array of location names the user has visited.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the user document.
 */
export const getCurrentUserVisitedLocations = async (): Promise<string[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return [];
  }

  return userDoc.data()?.visited ?? [];
};

/**
 * Sets the current user's visited locations in Firestore.
 * 
 * @param {string[]} visitedLocations - An array of location names the user has visited.
 * @returns {Promise<void>} A promise that resolves when the visited locations are set.
 * @throws {Error} If the user is not authenticated or if there is an error setting the user document.
 */
export const setCurrentUserVisitedLocations = async (visitedLocations: string[]): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }
  await setDoc(
    doc(firestore, "users", user.uid),
    { visited: visitedLocations },
    { merge: true }
  );
};

/**
 * Gets the current user's current streak count.
 * @returns { Promise<number> } The current streak count
 */
export const getCurrentUserStreak = async (): Promise<number> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }
  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return 0;
  }

  return userDoc.data()?.currentStreak ?? 0;
};

/**
 * Interface for user event tracking
 */
export interface UserEvent {
  id: string;
  eventId: string;
  completed: boolean;
}

/**
 * Adds an event to the current user's events subcollection.
 * 
 * @param {string} eventId - The ID of the event to add.
 * @returns {Promise<void>} A promise that resolves when the event is added.
 * @throws {Error} If the user is not authenticated or if there is an error adding the event.
 */
export const addEventForCurrentUser = async (eventId: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userEventRef = doc(firestore, "users", user.uid, "events", eventId);
  
  // Check if the event is already added
  const existingDoc = await getDoc(userEventRef);
  if (existingDoc.exists()) {
    console.log(`Event ${eventId} is already added for user ${user.uid}`);
    return;
  }

  await setDoc(userEventRef, {
    eventId: eventId,
    completed: false
  });
};

/**
 * Marks an event as completed for the current user.
 * 
 * @param {string} eventId - The ID of the event to mark as completed.
 * @returns {Promise<void>} A promise that resolves when the event is marked as completed.
 * @throws {Error} If the user is not authenticated or if there is an error updating the event.
 */
export const completeEventForCurrentUser = async (eventId: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userEventRef = doc(firestore, "users", user.uid, "events", eventId);
  const eventDoc = await getDoc(userEventRef);
  
  if (!eventDoc.exists()) {
    throw new Error(`Event ${eventId} not found for user ${user.uid}`);
  }

  await updateDoc(userEventRef, {
    completed: true
  });
};

/**
 * Retrieves all events for the current user from their events subcollection.
 * 
 * @returns {Promise<UserEvent[]>} A promise that resolves to an array of UserEvent objects.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the events.
 */
export const getCurrentUserEvents = async (): Promise<UserEvent[]> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const eventsCol = collection(firestore, "users", user.uid, "events");
  const snapshot = await getDocs(eventsCol);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...(doc.data() as Omit<UserEvent, "id">),
  }));
};

/**
 * Retrieves completed events for the current user.
 * 
 * @returns {Promise<UserEvent[]>} A promise that resolves to an array of completed UserEvent objects.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the events.
 */
export const getCurrentUserCompletedEvents = async (): Promise<UserEvent[]> => {
  const userEvents = await getCurrentUserEvents();
  return userEvents.filter(event => event.completed);
};

/**
 * Retrieves pending (not completed) events for the current user.
 * 
 * @returns {Promise<UserEvent[]>} A promise that resolves to an array of pending UserEvent objects.
 * @throws {Error} If the user is not authenticated or if there is an error retrieving the events.
 */
export const getCurrentUserPendingEvents = async (): Promise<UserEvent[]> => {
  const userEvents = await getCurrentUserEvents();
  return userEvents.filter(event => !event.completed);
};

/**
 * Checks if a specific event is completed by the current user.
 * 
 * @param {string} eventId - The ID of the event to check.
 * @returns {Promise<boolean>} A promise that resolves to true if the event is completed, false otherwise.
 * @throws {Error} If the user is not authenticated or if there is an error checking the event.
 */
export const isEventCompletedByCurrentUser = async (eventId: string): Promise<boolean> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not retrieve current user. User is not authenticated.");
  }

  const userEventRef = doc(firestore, "users", user.uid, "events", eventId);
  const eventDoc = await getDoc(userEventRef);
  
  if (!eventDoc.exists()) {
    return false;
  }

  return eventDoc.data()?.completed ?? false;
};

/**
 * Removes an event from the current user's events subcollection.
 * 
 * @param {string} eventId - The ID of the event to remove.
 * @returns {Promise<void>} A promise that resolves when the event is removed.
 * @throws {Error} If the user is not authenticated or if there is an error removing the event.
 */
export const removeEventForCurrentUser = async (eventId: string): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userEventRef = doc(firestore, "users", user.uid, "events", eventId);
  await deleteDoc(userEventRef);
};


