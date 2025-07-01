import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/firebaseConfig";
import { useRouter } from "expo-router";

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
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsReady(true);

      if (!firebaseUser) {
        router.replace("/login");
      } else {
        router.replace("/(tabs)/"); // TODO: replace with dashboard
      }
    });

    return unsubscribe;
  }, []);

  const logOut = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  return (
    <AuthContext.Provider value={{ user, isReady, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);