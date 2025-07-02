import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { firestore } from "@/firebaseConfig";
import { Task } from "@/types/Task";

/**
 * Retrieve all quest challenges.
 * @returns {Promise<Task[]>} A promise that resolves to an array of quest challenges
 * in descending order of creation date, each including its Firestore document ID.
 */
export const getAllQuestChallenges = async (): Promise<Task[]> => {
    const snap = await getDocs(
        query(collection(firestore, "questChallenges"), orderBy("dueDate", "desc"))
    );
    return snap.docs.map(
        (d) => ({ id: d.id, ...(d.data() as Omit<Task, "id">) }) as Task
    );
};

/**
 * Retrieve a specific quest challenge by its ID.
 * @param {string} questId The ID of the quest challenge to retrieve.
 * @returns {Promise<Task | null>} A promise that resolves to the quest challenge
 * if found (including its Firestore document ID), or null if not found.
 */
export const getQuestChallenge = async (
    questId: string
): Promise<Task | null> => {
    const snap = await getDoc(doc(firestore, "questChallenges", questId));
    if (!snap.exists()) return null;
    return ({ id: snap.id, ...(snap.data() as Omit<Task, "id">) }) as Task;
};
