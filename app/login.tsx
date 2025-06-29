import React, { useState } from 'react';
import { Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import LoginCharacters from '@/assets/images/login-characters.svg';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebaseConfig'; 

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

    const createAccountRedirect = () => {
      router.navigate('createAccount')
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
          {/* Logo Section  */}
          <Box className="items-center">
            <Image
              source={require('@/assets/images/unsw-logo.png')}
              style={{ width: 150, height: 58 }}
              resizeMode="contain"
            />
          </Box>

          {/* Welcome Section  */}
          <VStack space="xs" className="items-center">
            <Heading size="xl" className="text-black text-center font-bold">
              Welcome to UNSW Quest!
            </Heading>
            <Text size="md" className="text-black font-semibold text-center">
              Your College Life —Levelled up!
            </Text>
            <Text size="xs" className="text-gray-600 text-left leading-4" style={{ marginBottom: -10, marginLeft: -10, marginRight: -15 }}>
              Track your academic progress, complete College tasks, and explore campus to earn badges.
              Compete with friends and climb the leaderboard — all while staying on top of your events!
            </Text>
          </VStack>

          {/* Illustration */}
          <Box className="items-center" style={{ zIndex: 1 }}>
            <LoginCharacters className='w-10 h-3' />
          </Box>

          {/* Login Form  */}
          <VStack space="md" style={{ margin: -10 }}>
            <Text size="sm" className="text-gray-700 font-medium text-left">
              Enter your zID and zPassword
            </Text>

            {/* Email Input */}
            <Input
              variant="outline"
              size="md"
              style={{
                borderColor: '#d1d5db',
                borderWidth: 1,
                borderRadius: 12,
                backgroundColor: '#ffffff',
                minHeight: 48,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
                elevation: 1,
              }}
            >
              <InputSlot style={{ paddingLeft: 14 }}>
                <InputIcon as={Mail} style={{ color: '#9ca3af' }} />
              </InputSlot>
              <InputField
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                  fontSize: 15,
                  color: '#374151',
                  paddingLeft: 10,
                  fontWeight: '400'
                }}
              />
            </Input>

            {/* Password Input */}
            <Input
              variant="outline"
              size="md"
              style={{
                borderColor: '#d1d5db',
                borderWidth: 1,
                borderRadius: 12,
                backgroundColor: '#ffffff',
                minHeight: 48,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
                elevation: 1,
              }}
            >
              <InputSlot style={{ paddingLeft: 14 }}>
                <InputIcon as={Lock} style={{ color: '#9ca3af' }} />
              </InputSlot>
              <InputField
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={{
                  fontSize: 15,
                  color: '#374151',
                  paddingLeft: 10,
                  paddingRight: 40,
                  fontWeight: '400'
                }}
              />
              <InputSlot style={{ paddingRight: 14 }}>
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <InputIcon 
                    as={showPassword ? EyeOff : Eye} 
                    style={{ color: '#9ca3af' }} 
                  />
                </Pressable>
              </InputSlot>
            </Input>

            {/* Login Button */}
            <Button
              size="md"
              variant="solid"
              action="primary"
              onPress={signIn}
              isDisabled={isLoading}
              style={{
                backgroundColor: '#000000',
                borderRadius: 12,
                marginTop: 8,
                minHeight: 48,
              }}
            >
              <ButtonText style={{ fontSize: 16, fontWeight: '600', color: 'white' }}>
                {isLoading ? 'Logging in...' : 'Login'}
              </ButtonText>
            </Button>

            {/* Sign Up Button */}
            <Button
                size="md"
                variant="outline"
                onPress={createAccountRedirect}
                isDisabled={isLoading}
                style={{
                    borderColor: '#d1d5db',
                    borderWidth: 1,
                    borderRadius: 12,
                    backgroundColor: 'transparent',
                    minHeight: 48,
                    marginBottom: 42
                }}
                >
                <ButtonText style={{ fontSize: 16, fontWeight: '600', color: '#374151' }}>
                    {'Create an account'}
                </ButtonText>
            </Button>
          </VStack>
        </VStack>
      </Card>
    </LinearGradient>
  );
}

