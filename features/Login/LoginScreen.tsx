import LoginForm from '@/features/Login/LoginForm';
import LoginHeader from '@/features/Login/LoginHeader';
import { Card } from '@/components/library/ui/card';
import { VStack } from '@/components/library/ui/vstack';
import { PageLayout } from '@/components/PageLayout';
import { auth } from '@/firebaseConfig';
import { useAlerts } from '@/hooks/useAlerts';
import { handleAuthError } from '@/utils/authErrorMessages';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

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
    <PageLayout showScrollView={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            padding: 16,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Card size="lg" variant="ghost" className="bg-white rounded-3xl shadow-lg">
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
        </ScrollView>
      </KeyboardAvoidingView>
    </PageLayout>
  );
};

export default LoginScreen;
