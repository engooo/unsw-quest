import { initializeApp, getApp, getApps } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import Constants from 'expo-constants';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
// Ignoring due to an issue with the Firebase Auth package in React Native
// https://stackoverflow.com/questions/76961682/typeerror-0-auth-getreactnativepersistence-is-not-a-function
// @ts-ignore
import { getReactNativePersistence } from '@firebase/auth/dist/rn/index.js';
import { getDatabase } from 'firebase/database';

const expoConfig = (Constants as any).expoConfig;

const firebaseConfig = {
  apiKey: expoConfig?.extra?.firebaseApiKey,
  authDomain: expoConfig?.extra?.firebaseAuthDomain,
  projectId: expoConfig?.extra?.firebaseProjectId,
  storageBucket: expoConfig?.extra?.firebaseStorageBucket,
  messagingSenderId: expoConfig?.extra?.firebaseMessagingSenderId,
  appId: expoConfig?.extra?.firebaseAppId,
  measurementId: expoConfig?.extra?.firebaseMeasurementId,
  databaseURL: expoConfig?.extra?.firebaseDatabaseURL,
};

let firebaseApp;

if (getApps().length === 0) {
  firebaseApp = initializeApp(firebaseConfig);
} else {
  firebaseApp = getApp();
}

const auth = initializeAuth(firebaseApp, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
const firestore = getFirestore(firebaseApp);
const storage = getStorage(firebaseApp);
const realTimeDB = getDatabase(firebaseApp);

export { firebaseApp, auth, firestore, storage, realTimeDB };
