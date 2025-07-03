import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/firebaseConfig';
import { useRouter } from 'expo-router';

import { getFirestore, doc, getDoc } from 'firebase/firestore';
const db = getFirestore();


type AuthContextType = {
  user: User | null;
  isReady: boolean;
  logOut: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isReady: false,
  logOut: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setIsReady(true);

      if (!firebaseUser) {
        router.replace('/login');
        return;
      }
      
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      const userDocSnap = await getDoc(userDocRef);
      
      /** 
       * email is chosen for extra validation because if the user picks a profile
       * pic but then quits before writing to the db, their profile doesnt get made
       */
      if (userDocSnap.exists() && userDocSnap.data()?.name ) {
        router.replace('/(tabs)/'); // TODO: replace with dashboard
      } else {
        router.replace('/finishAccount');
      }
    });

    return unsubscribe;
  }, [router]);

  const logOut = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return <AuthContext.Provider value={{ user, isReady, logOut }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
