import { initializeApp, getApp, getApps } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
//@ts-ignore
import { getReactNativePersistence } from '@firebase/auth/dist/rn/index.js';
import { getFirestore } from 'firebase/firestore';
import Constants from 'expo-constants';

import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';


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

const auth = initializeAuth(firebaseApp, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
const firestore = getFirestore(firebaseApp);

export { firebaseApp, auth, firestore };