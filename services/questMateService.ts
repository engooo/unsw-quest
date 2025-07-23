import { firestore } from '../firebaseConfig';
import { 
  doc, 
  getDoc,
  getDocs,
  collection, 
  updateDoc, 
  arrayUnion
} from 'firebase/firestore';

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
