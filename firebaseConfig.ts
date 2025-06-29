import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from "firebase/storage";
import Constants from 'expo-constants';

const expoConfig = (Constants as any).expoConfig;

const firebaseConfig = {
  apiKey: expoConfig?.extra?.firebaseApiKey,
  authDomain: expoConfig?.extra?.firebaseAuthDomain,
  projectId: expoConfig?.extra?.firebaseProjectId,
  storageBucket: expoConfig?.extra?.firebaseStorageBucket,
  messagingSenderId: expoConfig?.extra?.firebaseMessagingSenderId,
  appId: expoConfig?.extra?.firebaseAppId,
  measurementId: expoConfig?.extra?.firebaseMeasurementId
};

let firebaseApp;

if (getApps().length === 0) {
  firebaseApp = initializeApp(firebaseConfig);
} else {
  firebaseApp = getApp();
}

const auth = getAuth(firebaseApp);
const firestore = getFirestore(firebaseApp);
const storage = getStorage(firebaseApp);

export { firebaseApp, auth, firestore, storage };
