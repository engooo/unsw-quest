import { firestore } from '../firebaseConfig';
import {
  doc,
  getDoc,
  getDocs,
  collection,
  updateDoc,
  arrayUnion,
  runTransaction,
} from 'firebase/firestore';

import { format } from 'date-fns';

// ======================================
// Fun Fact Challenge Answer Management
// ======================================

/**
 * Saves a user's answer to the fun fact question in Firestore.
 *
 * @param userId - The unique identifier of the user.
 * @param answer - The answer provided by the user.
 * @returns A promise that resolves when the answer has been saved.
 * @throws Will throw an error if the user does not exist in Firestore.
 */
export const saveFunFactAnswer = async (userId: string, answer: string): Promise<void> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  await updateDoc(userDocRef, {
    'questmateInfo.answers.answer': answer,
    'questmateInfo.answers.lastAnswerDate': new Date().toISOString(),
  });
};

/**
 * Fetches the user's last submitted fun fact answer.
 *
 * @param userId - The user's ID.
 * @returns A string of the answer or null if not found.
 */
export const fetchFunFactAnswer = async (userId: string): Promise<string | null> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  return userDoc.data()?.questmateInfo?.answers?.answer || null;
};

/**
 * Checks whether the user has answered the fun fact question today.
 *
 * @param userId - The user's ID.
 * @returns True if answered today, false otherwise.
 */
export const hasAnsweredToday = async (userId: string): Promise<boolean> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  const lastAnswerDate = userDoc.data()?.questmateInfo?.answers?.lastAnswerDate;
  if (!lastAnswerDate) return false;
  const today = new Date().toISOString().split('T')[0];
  const lastAnswerDateSplit = lastAnswerDate.split('T')[0];
  return lastAnswerDateSplit === today;
};

// ======================================
// Fun Fact Challenge Question Management
// ======================================

/**
 * Fetches all available fun fact questions from Firestore.
 *
 * @returns An array of questions with id and text.
 */
export const fetchAllQuestions = async () => {
  try {
    const querySnapshot = await getDocs(collection(firestore, 'questions'));
    const questions = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      text: doc.data().text,
    }));
    return questions;
  } catch (error) {
    console.error('Error fetching questions:', error);
    return [];
  }
};

/**
 * Fetches all question IDs that the user has already answered.
 *
 * @param userId - The user's ID.
 * @returns An array of used question IDs.
 */
export const fetchAllUsedQuestions = async (userId: string) => {
  try {
    const userDocRef = doc(firestore, 'users', userId);
    const userDoc = await getDoc(userDocRef);
    if (!userDoc.exists()) {
      console.error('User document does not exist');
      return [];
    }
    const usedQuestions = userDoc.data()?.questmateInfo?.questions?.usedQuestions || [];
    return usedQuestions;
  } catch (error) {
    console.error('Error fetching used questions:', error);
    return [];
  }
};

/**
 * Checks if the user has already generated a question today.
 *
 * @param userDoc - The user document data.
 * @returns True if a question was generated today, false otherwise.
 */
const hasGeneratedQuestionToday = (userDoc: any): boolean => {
  const today = new Date().toISOString().split('T')[0];
  const lastGeneratedDate = userDoc.questmateInfo?.questions?.lastQuestionGeneratedDate;
  if (!lastGeneratedDate) return false;
  const lastGeneratedDateSplit = lastGeneratedDate.split('T')[0];
  return lastGeneratedDateSplit === today;
};

/**
 * Gets the most recently generated question for the user.
 *
 * @param userDoc - The user document.
 * @returns The last generated question object.
 */
const getLastQuestion = async (userDoc: any): Promise<{ id: string; text: string } | null> => {
  const lastQuestionGeneratedId = userDoc.data()?.questmateInfo?.questions?.lastQuestionGeneratedId;
  if (lastQuestionGeneratedId) {
    const questionDoc = await getDoc(doc(firestore, 'questions', lastQuestionGeneratedId));
    if (questionDoc.exists()) {
      return { id: questionDoc.id, text: questionDoc.data().text };
    } else {
      console.error('Last generated question does not exist');
      return null;
    }
  } else {
    console.error('No last generated question ID found');
    return null;
  }
};

/**
 * Returns a random fun fact question for the user, avoiding repeats where possible.
 *
 * @param userId - The user's ID.
 * @returns A question object or null.
 */
export const getRandomQuestion = async (
  userId: string,
): Promise<{ id: string; text: string } | null> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);

  if (hasGeneratedQuestionToday(userDoc.data())) {
    return getLastQuestion(userDoc);
  }

  const questions = await fetchAllQuestions();
  const usedQuestionIds = await fetchAllUsedQuestions(userId);
  const unusedQuestionIds = questions.filter((q) => !usedQuestionIds.includes(q.id));

  const randomQuestion =
    unusedQuestionIds.length > 0
      ? unusedQuestionIds[Math.floor(Math.random() * unusedQuestionIds.length)]
      : questions[Math.floor(Math.random() * questions.length)];

  if (unusedQuestionIds.length === 0) {
    await updateDoc(userDocRef, {
      'questmateInfo.questions.usedQuestions': [],
    });
  }

  await updateDoc(userDocRef, {
    'questmateInfo.questions.usedQuestions': arrayUnion(randomQuestion.id),
    'questmateInfo.questions.lastQuestionGeneratedId': randomQuestion.id,
    'questmateInfo.questions.lastQuestionGeneratedDate': new Date().toISOString(),
  });

  return randomQuestion;
};

// ======================================
// Photo Management
// ======================================
/**
 * Checks whether the user has taken a photo today.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to true if the user has taken a photo today, otherwise false.
 * @throws If the user does not exist in the database.
 */
export const hasPhotoTakenToday = async (userId: string): Promise<boolean> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  const lastPhotoDate = userDoc.data()?.questmateInfo?.photos?.lastPhotoDate;
  if (!lastPhotoDate) return false;
  const today = new Date().toISOString().split('T')[0];
  const lastPhotoDateSplit = lastPhotoDate.split('T')[0];
  return lastPhotoDateSplit === today;
};

/**
 * Saves the user's photo URI and the timestamp of when the photo was taken.
 *
 * @param userId - The user's unique identifier.
 * @param photoUri - The URI of the photo to be saved.
 * @returns A promise that resolves when the photo data is successfully saved.
 * @throws If the user does not exist in the database.
 */
export const savePhotoTaken = async (userId: string, photoUri: string): Promise<void> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  await updateDoc(userDocRef, {
    'questmateInfo.photos.photoUri': photoUri,
    'questmateInfo.photos.lastPhotoDate': new Date().toISOString(),
  });
};

/**
 * Fetches the URI of the photo the user took (if any).
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to the photo URI or null if not found.
 * @throws If the user does not exist in the database.
 */
export const fetchPhotoTaken = async (userId: string): Promise<string | null> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  return userDoc.data()?.questmateInfo?.photos?.photoUri || null;
};

// ======================================
// Match Making Service
// ======================================

/**
 * Generates the current week's ID in the format "yyyy-'W'II".
 *
 * @returns A string representing the current week's identifier.
 */
export const getCurrentWeekId = () => {
  return format(new Date(), "yyyy-'W'II");
};

/**
 * Attempts to match the user with a QuestMate for the current week.
 * If someone is in the queue, they are paired together.
 * If no one is available, the user is added to the waiting queue.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves once matchmaking is complete or skipped.
 */
export const tryMatchQuestMate = async (userId: string) => {
  const weekId = format(new Date(), "yyyy-'W'II");
  const weekRef = doc(firestore, 'questMateWeek', weekId);
  const userMatchRef = doc(firestore, 'questMateWeek', weekId, 'matches', userId);

  const matchSnapshot = await getDoc(userMatchRef);
  if (matchSnapshot.exists()) return; // already matched this week

  await runTransaction(firestore, async (transaction) => {
    const weekSnap = await transaction.get(weekRef);
    let queue = [];

    if (weekSnap.exists()) {
      queue = weekSnap.data().waitingQueue || [];
    }

    if (queue.length > 0) {
      const partnerId = queue[0];
      const partnerRef = doc(firestore, 'questMateWeek', weekId, 'matches', partnerId);

      transaction.set(userMatchRef, { partnerId });
      transaction.set(partnerRef, { partnerId: userId });

      // Remove the matched partner from the queue
      transaction.update(weekRef, {
        waitingQueue: queue.slice(1),
      });
    } else {
      // No one waiting, add self to queue
      transaction.set(
        weekRef,
        {
          waitingQueue: arrayUnion(userId),
        },
        { merge: true },
      );
    }
  });
};

/**
 * Retrieves the user's matched QuestMate for the current week.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to the partner's userId if matched, or null if not.
 */
export const getQuestMate = async (userId: string) => {
  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', userId);
  const matchSnap = await getDoc(matchRef);
  return matchSnap.exists() ? matchSnap.data().partnerId : null;
};

/**
 * Marks the user as opted-in for the current week's challenge.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves once the opt-in flag is saved.
 */
export const optInForWeek = async (userId: string) => {
  const weekId = getCurrentWeekId();

  const userRef = doc(firestore, 'users', userId);

  await updateDoc(userRef, {
    'questMateStatus.optedInWeeks': arrayUnion(weekId),
  });
};

/**
 * Checks if the user has opted-in for the current week's challenge.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to true if the user is opted in, otherwise false.
 */
export const hasOptedInForWeek = async (userId: string): Promise<boolean> => {
  const weekId = getCurrentWeekId();
  const userSnap = await getDoc(doc(firestore, 'users', userId));
  const data = userSnap.data();
  return data?.questMateStatus?.optedInWeeks?.includes(weekId) ?? false;
};

/**
 * Marks the user's challenge as completed for the current week.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves when the status is updated.
 */
export const markChallengeComplete = async (userId: string): Promise<void> => {
  const weekId = getCurrentWeekId();
  const userRef = doc(firestore, 'users', userId);

  await updateDoc(userRef, {
    'questMateStatus.completedWeeks': arrayUnion(weekId),
  });
};

/**
 * Checks whether the user has completed the current week's challenge.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to true if completed, otherwise false.
 */
export const hasCompletedChallenge = async (userId: string): Promise<boolean> => {
  const weekId = getCurrentWeekId();
  const userSnap = await getDoc(doc(firestore, 'users', userId));

  const data = userSnap.data();
  return data?.questMateStatus?.completedWeeks?.includes(weekId) ?? false;
};
