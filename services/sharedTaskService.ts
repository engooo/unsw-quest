import { auth, firestore } from "@/firebaseConfig";
import { Task } from "@/types/Task";
import { addDoc, collection, doc, getDoc, updateDoc, Timestamp } from "firebase/firestore";

/**
 * Adds a new shared task to the `sharedTasks` collection in Firestore.
 *
 * @param {Omit<Task, "id">} taskData - The task data to be added.
 * @returns {Promise<void>} A promise that resolves when the task is added.
 * @throws {Error} If the user is not authenticated or if there is an error adding the task.
 */
export const addSharedTask = async (
  taskData: Omit<Task, "id">
): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not add shared task. User is not authenticated.");
  }

  const sharedTasksCollectionRef = collection(firestore, "sharedTasks");

  const formattedTask = {
    ...taskData,
    ownerId: user.uid,
    completedBy: [],
  };

  await addDoc(sharedTasksCollectionRef, formattedTask);
};

/**
 * Adds participants to a shared task.
 *
 * @param taskId - The ID of the task to which participants will be added.
 * @param participantIds 
 */
export const addParticipantToSharedTask = async (
  taskId: string,
  participantIds: string[]
): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Could not add participant. User is not authenticated.");
  }

  const sharedTasksCollectionRef = collection(firestore, "sharedTasks");

  const taskRef = doc(sharedTasksCollectionRef, taskId);
  await updateDoc(taskRef, {
    participants: participantIds
  });
};

/**
 * Retrieves the participants of a shared task.
 * 
 * @param taskId - The ID of the task to retrieve participants for.
 * @returns {Promise<string[]>} A promise that resolves to an array of participant IDs.
 * @throws {Error} If the task is not found.
 */
export const getSharedTaskParticipants = async (taskId: string): Promise<string[]> => {
  const sharedTasksCollectionRef = collection(firestore, "sharedTasks");
  const taskRef = doc(sharedTasksCollectionRef, taskId);
  
  const taskDoc = await getDoc(taskRef);
  if (!taskDoc.exists()) {
      throw new Error("Task not found");
  }
  
  const taskData = taskDoc.data();
  return taskData.participants || [];
};

export const completeSharedTask = async (taskId: string): Promise<void> => {
  const sharedTasksCollectionRef = collection(firestore, "sharedTasks");
  const taskRef = doc(sharedTasksCollectionRef, taskId);

  const taskDoc = await getDoc(taskRef);
  if (!taskDoc.exists()) {
    throw new Error("Task not found");
  }

  await updateDoc(taskRef, {
    complete: true,
    completedDate: Timestamp.fromDate(new Date())
  });
}
