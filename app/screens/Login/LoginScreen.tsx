import LoginForm from '@/app/screens/Login/LoginForm';
import LoginHeader from '@/app/screens/Login/LoginHeader';
import { Card } from '@/components/ui/card';
import { VStack } from '@/components/ui/vstack';
import { auth } from '@/firebaseConfig';
import { useAlerts } from '@/hooks/useAlerts';
import { handleAuthError } from '@/utils/authErrorMessages';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { showError } = useAlerts();

  const signIn = async () => {
    setIsLoading(true);
    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      if (user) {
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      showError(handleAuthError(error));
    }
    setTimeout(() => setIsLoading(false), 2000);
  };

  const signUp = async () => {
    setIsLoading(true);
    try {
      const user = await createUserWithEmailAndPassword(auth, email, password);
      if (user) router.replace('/(tabs)');
    } catch (error: any) {
      showError(handleAuthError(error));
    }
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <LinearGradient
      colors={['#B0AF67', '#FFFDC2']}
      style={{ flex: 1, justifyContent: 'center', padding: 16 }}
    >
      <Card size="lg" variant="elevated" className="bg-white rounded-3xl shadow-2xl">
        <VStack space="md" className="p-6">
          <LoginHeader />
          <LoginForm
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            isLoading={isLoading}
            onLogin={signIn}
            onSignUp={signUp}
          ></LoginForm>
        </VStack>
      </Card>
    </LinearGradient>
  );
};

export default LoginScreen;
