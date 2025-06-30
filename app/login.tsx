import React, { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { VStack } from '@/components/ui/vstack';
import { Card } from '@/components/ui/card';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebaseConfig'; 
import LoginForm from '@/components/LoginForm';
import LoginHeader from '@/components/LoginHeader';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const signIn = async () => {
        setIsLoading(true);
        try {
        const user = await signInWithEmailAndPassword(auth, email, password)
        if (user) { 
            router.replace('/(tabs)')
            
        }
        } catch (error: any) {
        alert('Sign in failed: ' + error.message)
        }
        setTimeout(() => setIsLoading(false), 2000);
    }

    const signUp = async () => {
        try {
        const user = await createUserWithEmailAndPassword(auth, email, password)
        if (user)router.replace('/(tabs)')
        } catch (error: any) {
            alert('Sign up failed: ' + error.message)
        }
        setTimeout(() => setIsLoading(false), 2000);
    }

  return (
    <LinearGradient
      colors={['#B0AF67', '#FFFDC2']}
      style={{ flex: 1, justifyContent: 'center', padding: 16 }}
    >
      <Card
        size="lg"
        variant="elevated"
        className="bg-white rounded-3xl shadow-2xl"
      >
        <VStack space="md" className="p-6">
          <LoginHeader/>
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
}

