import { auth, firestore } from '../firebaseConfig';
import { 
  doc, 
  getDoc,
  getDocs,
  collection, 
  updateDoc, 
  arrayUnion,
  runTransaction,
  increment
} from 'firebase/firestore';

import { format } from "date-fns"
// ======================================
// Fun Fact Challenge Answer Management
// ======================================
export const saveFunFactAnswer = async (userId: string, answer: string): Promise<void> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef); 
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  await updateDoc(userDocRef, {
    'questmateInfo.answers.answer': answer,
    'questmateInfo.answers.lastAnswerDate': new Date().toISOString()
  });
}

export const fetchFunFactAnswer = async (userId: string): Promise<string | null> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  return userDoc.data()?.questmateInfo?.answers?.answer || null;
}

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
}

// ======================================
// Fun Fact Challenge Question Management
// ======================================
export const fetchAllQuestions = async () => {
  try {
    const querySnapshot = await getDocs(collection(firestore, 'questions'));
    const questions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      text: doc.data().text
    }));
    return questions;
  } catch (error) {
    console.error("Error fetching questions:", error);
    return [];
  }
}

export const fetchAllUsedQuestions = async (userId: string) => {
  try {
    const userDocRef = doc(firestore, 'users', userId);
    const userDoc = await getDoc(userDocRef);
    if (!userDoc.exists()) {
      console.error("User document does not exist");
      return [];
    }
    const usedQuestions = userDoc.data()?.questmateInfo?.questions?.usedQuestions || [];
    return usedQuestions;
  } catch (error) {
    console.error("Error fetching used questions:", error);
    return [];
  }
}

const hasGeneratedQuestionToday = (userDoc: any): boolean => {
  const today = new Date().toISOString().split('T')[0];
  const lastGeneratedDate = userDoc.questmateInfo?.questions?.lastQuestionGeneratedDate;

  if (!lastGeneratedDate) return false;

  const lastGeneratedDateSplit = lastGeneratedDate.split('T')[0];
  return lastGeneratedDateSplit === today;
}

const getLastQuestion = async (userDoc: any): Promise<{ id: string; text: string } | null> => {
  const lastQuestionGeneratedId = userDoc.data()?.questmateInfo?.questions?.lastQuestionGeneratedId;
  if (lastQuestionGeneratedId) {
    const questionDoc = await getDoc(doc(firestore, 'questions', lastQuestionGeneratedId));
    if (questionDoc.exists()) {
      return { id: questionDoc.id, text: questionDoc.data().text };
    } else {
      console.error("Last generated question does not exist");
      return null;
    }
  } else {
    console.error("No last generated question ID found");
    return null;
  }
}

export const getRandomQuestion = async (
  userId: string,
): Promise<{ id: string; text: string } | null> => {

  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);

  // Check if the question has already been generated today
  if (hasGeneratedQuestionToday(userDoc.data())) {
    return getLastQuestion(userDoc);
  } 

  const questions = await fetchAllQuestions();
  const usedQuestionIds = await fetchAllUsedQuestions(userId);
  const unusedQuestionIds = questions.filter(q => !usedQuestionIds.includes(q.id))

  
  const randomQuestion = unusedQuestionIds.length > 0
    ? unusedQuestionIds[Math.floor(Math.random() * unusedQuestionIds.length)]
    : questions[Math.floor(Math.random() * questions.length)];
    
  // Reset usedQuestions if all have been used
  if (unusedQuestionIds.length === 0) {
    const userDocRef = doc(firestore, 'users', userId);
    await updateDoc(userDocRef, {
      'questmateInfo.questions.usedQuestions': []
    });
  }

  // Mark the question as used for the user 
  await updateDoc(userDocRef, {
    'questmateInfo.questions.usedQuestions': arrayUnion(randomQuestion.id),
    'questmateInfo.questions.lastQuestionGeneratedId': randomQuestion.id,
    'questmateInfo.questions.lastQuestionGeneratedDate': new Date().toISOString()
  });

  return randomQuestion;
};


// ======================================
// Photo Management
// ======================================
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
} 

export const savePhotoTaken = async (userId: string, photoUri: string): Promise<void> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }
  await updateDoc(userDocRef, {
    'questmateInfo.photos.photoUri': photoUri,
    'questmateInfo.photos.lastPhotoDate': new Date().toISOString()
  });
} 

export const fetchPhotoTaken = async (userId: string): Promise<string | null> => {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    throw new Error('User does not exist');
  }         
  return userDoc.data()?.questmateInfo?.photos?.photoUri || null;
} 

// ======================================
// Match Making Service
// ======================================

export const getCurrentWeekId = () => {
  return format(new Date(), "yyyy-'W'II");
}

export const tryMatchQuestMate = async (userId: string) => {
  const weekId = format(new Date(), "yyyy-'W'II");
  const weekRef = doc(firestore, "questMateWeek", weekId);
  const userMatchRef = doc(firestore, "questMateWeek", weekId, "matches", userId);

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
      const partnerRef = doc(firestore, "questMateWeek", weekId, "matches", partnerId);

      transaction.set(userMatchRef, { partnerId });
      transaction.set(partnerRef, { partnerId: userId });

      // Remove the matched partner from the queue
      transaction.update(weekRef, {
        waitingQueue: queue.slice(1),
      });
    } else {
      // No one waiting, add self to queue
      transaction.set(weekRef, {
        waitingQueue: arrayUnion(userId),
      }, { merge: true });
    }
  });
}

export const getQuestMate = async (userId: string) => {
  const weekId = await getCurrentWeekId();
  const matchRef = doc(firestore, "questMateWeek", weekId, "matches", userId);
  const matchSnap = await getDoc(matchRef);
  return matchSnap.exists() ? matchSnap.data().partnerId : null;
}

export const optInForWeek = async (userId: string) => {
  const weekId = getCurrentWeekId();

  const userRef = doc(firestore, "users", userId);

  await updateDoc(userRef, {
    "questMateStatus.optedInWeeks": arrayUnion(weekId),
  });
}

export const hasOptedInForWeek = async (userId: string): Promise<boolean> => {
  const weekId = getCurrentWeekId();
  const userSnap = await getDoc(doc(firestore, "users", userId));
  const data = userSnap.data();
  return data?.questMateStatus?.optedInWeeks?.includes(weekId) ?? false;
}

export const markChallengeComplete = async (userId: string): Promise<void> => {
  const weekId = getCurrentWeekId();
  const userRef = doc(firestore, "users", userId);

  await updateDoc(userRef, {
    "questMateStatus.completedWeeks": arrayUnion(weekId),
  });
};

export const hasCompletedChallenge = async (userId: string): Promise<boolean> => {
  const weekId = getCurrentWeekId();
  const userSnap = await getDoc(doc(firestore, "users", userId));

  const data = userSnap.data();
  console.log(weekId)
  return data?.questMateStatus?.completedWeeks?.includes(weekId) ?? false;
};

export const addQuestMatePoints = async (points: number): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userDocRef = doc(firestore, "users", user.uid);

  await updateDoc(userDocRef, {
    points: increment(points),
  });
};