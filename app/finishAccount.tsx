import React, { useEffect, useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Alert, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Platform, Keyboard } from 'react-native';
import { auth } from '@/firebaseConfig';
import { useRouter } from 'expo-router';
import { collegeList } from '@/constants/CollegeList';
import { User } from '@/types/User';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HStack } from '@/components/ui/hstack';
import { UploadAvatarButton } from '@/components/UploadAvatarButton';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';

import {
  Select,
  SelectContent,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger
} from '@/components/ui/select';
import { ButtonText } from '@/components/ui/button';
import LogOut from './(protected)/(tabs)/logout';

const db = getFirestore();

const CreateAccountScreen = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [college, setCollege] = useState('');
  const [collegeError, setCollegeError] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [triedToProgress, setTriedToProgress] = useState(false)

  useEffect(() => {
    if (!username) {
      setUsernameError("^ Username cannot be empty")
    } else {
      setUsernameError('')
    }
  }, [username])

  useEffect(() => {
    if (!collegeList.includes(college)) {
      setCollegeError("^ Please select a valid UNSW college")
    } else {
      setCollegeError('')
    }
  }, [college])

  const validateStep = () => {
    return (
      (step == 1 && !usernameError) ||
      (step == 2 && !collegeError)
    )
  }

  const handleNext = () => {
    setTriedToProgress(true)
    if (validateStep()) {
      setTriedToProgress(false)
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleCreateAccount = async () => {
    try {
      setIsLoading(true);
      const email = auth.currentUser?.email
      const uid = auth.currentUser?.uid
      if (!email || !uid) throw new Error("This user does not exist");

      const newUser: User = {
        name: username,
        email: email,
        college: college,
        rewards: [],
        points: 0,
        join_date: new Date(),
        tasks: [],
        events: [],
      }

      await setDoc(doc(db, 'users', uid),
        newUser,
        { merge: true }
      );

      router.replace('/(tabs)');
    } catch (error: any) {
      alert('Error creating account:' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/'); // or use `router.push('/login')` depending on your routing
    } catch (error: any) {
      Alert.alert("Logout failed", error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior='padding'
    >
      {/* Fix for web version */}
      <TouchableWithoutFeedback onPress={() => {
        if (Platform.OS !== 'web') Keyboard.dismiss();
      }}>
        <SafeAreaView className="flex-1 justify-center m-5">
          <SafeAreaView className="flex-1 justify-center m-5">
            <View className="absolute top-0 right-0">
              <TouchableOpacity onPress={handleLogout} className="px-3 py-2 bg-gray-200 rounded-md">
                <Text className="text-sm font-semibold text-black">Logout</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-4xl font-semibold mb-5">Welcome to Quest!</Text>
            <Text className="text-lg font-semibold mb-10">Let's finish making your account</Text>
            {step === 1 && (
              <>
                <Text className="text-base">Please choose a display name</Text>
                <TextInput
                  className="bg-white p-3 rounded-lg my-2 border-none"
                  placeholderTextColor="#9CA3AF"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  placeholder="Display Name"
                />
                {
                  triedToProgress &&
                  <Text className="text-red-500">{usernameError}</Text>
                }
              </>
            )}

            {step === 2 && (
              <>
                <Text className="text-base">Which college are you in?</Text>
                <Select selectedValue={college} onValueChange={setCollege}>
                  <SelectTrigger className="bg-white p-3 rounded-lg my-2 border-none" variant="outline" size="md">
                    <SelectInput placeholder="Press to Select" />
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectContent>
                      {collegeList.map((collegeName, index) => (
                        <SelectItem
                          key={index}
                          label={collegeName}
                          value={collegeName}
                        />
                      ))}
                    </SelectContent>
                  </SelectPortal>
                </Select>
                {
                  triedToProgress &&
                  <Text className="text-red-500">{collegeError}</Text>
                }
              </>
            )}

            {step === 3 && (
              <>
                <View className="items-center mb-3">
                  <Image
                    source={avatarUrl ? { uri: avatarUrl } : require('@/assets/images/no_profile.png')}
                    style={{
                      width: 160,
                      height: 160,
                      borderRadius: '50%',
                    }} // TODO: get working with nativewind classnames
                    resizeMode="cover"
                  />
                </View>
                <Text className="text-base">Optionally, upload a profile picture</Text>
                <UploadAvatarButton setAvatarUrl={setAvatarUrl} />
              </>
            )}

            <View className="pt-5">
              <HStack className="flex-row justify-between items-center">
                <TouchableOpacity
                  disabled={step <= 1}
                  onPress={handlePrev}
                  className={`bg-black px-5 py-3 rounded-lg ${step <= 1 ? 'opacity-0' : ''}`}
                >
                  <Text className="text-white text-base">Back</Text>
                </TouchableOpacity>
                {step < 3 ? (
                  <TouchableOpacity
                    onPress={handleNext}
                    className="bg-black px-5 py-3 rounded-lg"
                  >
                    <Text className="text-white text-base">Next</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={handleCreateAccount}
                    disabled={isLoading}
                    className="bg-black px-5 py-3 rounded-lg"
                  >
                    <Text
                      className="text-white text-base"
                    >
                      {isLoading ? 'Loading...' : 'Finish Account'}
                    </Text>
                  </TouchableOpacity>
                )}
              </HStack>
            </View>
          </SafeAreaView>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default CreateAccountScreen;