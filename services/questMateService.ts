import { auth, firestore } from '../firebaseConfig';
import {
  doc,
  getDoc,
  getDocs,
  collection,
  updateDoc,
  arrayUnion,
  runTransaction,
  setDoc,
} from 'firebase/firestore';

import { format } from 'date-fns';
import { getBlobFromUri, uploadBlobToStorage } from './storageService';

// ======================================
// Fun Fact Challenge Answer Management
// ======================================

/**
 * Saves a user's answer to the fun fact question in Firestore.
 *
 * @param answer - The answer provided by the user.
 * @returns A promise that resolves when the answer has been saved.
 * @throws Will throw an error if the user does not exist in Firestore.
 */
export const saveFunFactAnswer = async (answer: string): Promise<void | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No user is logged in');
  }

  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  await updateDoc(matchRef, {
    answer: answer,
  });
};

/**
 * Fetches the user's last submitted fun fact answer.
 *
 * @returns A string of the answer or null if not found.
 */
export const fetchFunFactAnswer = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No user is logged in');
  }

  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  const matchDoc = await getDoc(matchRef);
  return matchDoc.data()?.answer || null;
};

/**
 * Checks whether the user has answered the fun fact question today.
 *
 * @param userId - The user's ID.
 * @returns True if answered today, false otherwise.
 */
export const hasAnsweredToday = async (userId: string): Promise<boolean> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No user is logged in');
  }

  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  const matchDoc = await getDoc(matchRef);
  if (matchDoc.data()?.answer) {
    return true;
  }
  return false;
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
 * Returns a random fun fact question for the user, avoiding repeats where possible.
 *
 * If there user already has a fun fact of the week, that question will be returned instead
 * @param userId - The user's ID.
 * @returns A question object or null.
 */
export const fetchRandomQuestion = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No user is logged in');
  }

  const weekId = await getCurrentWeekId();
  const userDocRef = doc(firestore, 'users', user.uid);
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  const matchDoc = await getDoc(matchRef);
  const question = matchDoc.data()?.question || null;
  if (question) {
    return question;
  }

  const questions = await fetchAllQuestions();
  const usedQuestionIds = await fetchAllUsedQuestions(user.uid);
  const unusedQuestionIds = questions.filter((q) => !usedQuestionIds.includes(q.id));

  const randomQuestion =
    unusedQuestionIds.length > 0
      ? unusedQuestionIds[Math.floor(Math.random() * unusedQuestionIds.length)]
      : questions[Math.floor(Math.random() * questions.length)];

  // reset user's seen questions if all questions have been seen
  if (unusedQuestionIds.length === 0) {
    await updateDoc(userDocRef, {
      'questmateInfo.questions.usedQuestions': [],
    });
  }

  await updateDoc(userDocRef, {
    'questmateInfo.questions.usedQuestions': arrayUnion(randomQuestion.id),
  });

  await updateDoc(matchRef, {
    question: randomQuestion.text,
  });

  return randomQuestion.text;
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
export const hasPhotoTakenToday = async (): Promise<boolean> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No user is logged in');
  }

  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  const matchDoc = await getDoc(matchRef);
  if (matchDoc.data()?.photoUrl) {
    return true;
  } else {
    return false;
  }
};

/**
 * Uploads a user's questmate photo to Firebase Storage.
 *
 * @param {Blob} file - The Blob object representing the questmate image to upload.
 * @returns {Promise<string>} The URL of the uploaded avatar.
 * @throws {Error} If the user is not authenticated or if the upload fails.
 */
export const uploadQuestmatePhoto = async (uri: string): Promise<string> => {
  console.log('Uploading photo:', uri);
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  const blob = await getBlobFromUri(uri);
  if (!blob) {
    throw new Error('Failed to convert image to Blob');
  }

  const url = await uploadBlobToStorage(`questmatePhotos/${user.uid}`, blob);
  console.log('Photo uploaded successfully:', url);
  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  await updateDoc(matchRef, {
    photoUrl: url,
  });

  return url;
};

/**
 * Fetches the URI of the photo the user took (if any).
 *
 * @returns A promise that resolves to the photo URI or null if not found.
 * @throws If the user does not exist in the database.
 */
export const fetchPhotoTaken = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);

  const matchDoc = await getDoc(matchRef);
  return matchDoc.data()?.photoUrl || null;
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
export const tryMatchQuestMate = async () => {
  const weekId = format(new Date(), "yyyy-'W'II");
  const weekRef = doc(firestore, 'questMateWeek', weekId);
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }
  const userMatchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);

  const matchSnapshot = await getDoc(userMatchRef);
  if (matchSnapshot.exists()) return; // already matched this week

  await runTransaction(firestore, async (transaction) => {
    const weekSnap = await transaction.get(weekRef);
    let queue = [];

    if (weekSnap.exists()) {
      queue = weekSnap.data().waitingQueue || [];
    }

    if (queue.length > 0) {
      // const partnerId = queue[0];
      const partnerId: string | undefined = queue.find((id: string) => id !== user.uid);

      if (partnerId) {
        const partnerRef = doc(firestore, 'questMateWeek', weekId, 'matches', partnerId);

        transaction.set(userMatchRef, { partnerId });
        transaction.set(partnerRef, { partnerId: user.uid });

        // Remove the matched partner from the queue
        transaction.update(weekRef, {
          waitingQueue: queue.filter((id: string) => id !== partnerId && id !== user.uid),
        });
      } else {
        // No valid partner found, add self to queue
        transaction.set(
          weekRef,
          {
            waitingQueue: arrayUnion(user.uid),
          },
          { merge: true },
        );
      }
    } else {
      // No one waiting, add self to queue
      transaction.set(
        weekRef,
        {
          waitingQueue: arrayUnion(user.uid),
        },
        { merge: true },
      );
    }
  });
};

/**
 * Retrieves the user's matched QuestMate for the current week.
 *
 * @returns A promise that resolves to the partner's userId if matched, or null if not.
 */
export const getQuestMate = async () => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }
  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  const matchSnap = await getDoc(matchRef);
  return matchSnap.exists() ? matchSnap.data().partnerId : null;
};

/**
 * Marks the user as opted-in for the current week's challenge.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves once the opt-in flag is saved.
 */
export const optInForWeek = async () => {
  console.log('start of opt in week');
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  const weekId = getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId);
  await setDoc(
    matchRef,
    {
      waitingQueue: arrayUnion(user.uid),
    },
    { merge: true },
  );
  console.log('end of opt in week');
};

/**
 * Checks if the user has opted-in for the current week's challenge.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to true if the user is opted in, otherwise false.
 */
export const hasOptedInForWeek = async (): Promise<boolean> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  const weekId = getCurrentWeekId();
  const weekDocRef = doc(firestore, 'questMateWeek', weekId);
  const weekDocSnap = await getDoc(weekDocRef);

  if (weekDocSnap.exists()) {
    const data = weekDocSnap.data();
    const queue = data.waitingQueue || [];
    const isInQueue = queue.includes(user.uid);
    // const matches = data.matches || [];
    // const isInMatches = matches.includes(user.uid);

    const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
    const matchSnap = await getDoc(matchRef);
    const isInMatches = matchSnap.exists();

    console.log('isInQueue:', isInQueue, 'isInMatches:', isInMatches);
    return isInQueue || isInMatches;
  }

  return false;
};

/**
 * Marks the user's challenge as completed for the current week.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves when the status is updated.
 */
export const markChallengeComplete = async (): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }
  const weekId = getCurrentWeekId();
  const matchRef = doc(firestore, 'questMateWeek', weekId, 'matches', user.uid);
  await updateDoc(matchRef, {
    completed: true,
  });
};

/**
 * Checks whether the user has completed the current week's challenge.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to true if completed, otherwise false.
 */
export const hasCompletedChallenge = async (): Promise<boolean> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Could not retrieve current user. User is not authenticated.');
  }

  const weekId = getCurrentWeekId();
  const userSnap = await getDoc(doc(firestore, 'questMateWeek', weekId, 'matches', user.uid));

  const data = userSnap.data()?.completed;
  if (data) {
    return true;
  } else {
    return false;
  }
};

/**
 * Retrieves the user's data from Firestore.
 *
 * @param userId - The user's unique identifier.
 * @returns A promise that resolves to the user's data.
 * @throws {Error} If the user does not exist in the database.
 */
export const getUserData = async (userId: string) => {
  const userRef = doc(firestore, 'users', userId);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    return userSnap.data();
  } else {
    throw new Error('User does not exist');
  }
};
