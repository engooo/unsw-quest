import { firestore } from '../firebaseConfig';
import { addDoc, collection } from 'firebase/firestore';

// Question data for the QuestMate game
export const questions = [
  { text: "What's the best food on campus?" },
  { text: 'Which lecturer is the GOAT?' },
  { text: 'What’s your favorite hidden spot at uni?' },
  { text: 'Where do you chill between lectures?' },
  { text: "What's your go-to cafe order on campus?" },
  { text: 'What event on campus is a must-attend?' },
  { text: 'Where’s the worst bathroom on campus?' },
  { text: "What's the best kept secret at UNSW?" },
  { text: 'Which building has the nicest study vibe?' },
  { text: 'What’s one club everyone should join?' },
];

export async function populateQuestions() {
  for (const question of questions) {
    await addDoc(collection(firestore, 'questions'), question);
  }
  console.log('Questions successfully added.');
}

populateQuestions().catch(console.error);
