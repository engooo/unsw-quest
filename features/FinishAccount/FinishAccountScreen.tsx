import { HStack } from '@/components/library/ui/hstack';
import UploadAvatarButton from '@/components/UploadAvatarButton';
import { collegeList } from '@/constants/CollegeList';
import { auth } from '@/firebaseConfig';
import { User } from '@/types/User';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { doc, getFirestore, setDoc, Timestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Select,
  SelectContent,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from '@/components/library/ui/select';
import QuestAvatar from '@/components/QuestAvatar';
import { useAlerts } from '@/hooks/useAlerts';

const db = getFirestore();

const FinishAccountScreen = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [college, setCollege] = useState('');
  const [collegeError, setCollegeError] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [triedToProgress, setTriedToProgress] = useState(false);

  const { showError } = useAlerts();

  const getClancyMessage = () => {
    switch (step) {
      case 1:
        return "Hi there! 👋 Let's start by choosing a cool display name that everyone will see!";
      case 2:
        return "Great choice! 🎓 Now let's select your UNSW college so we can connect you with your community!";
      case 3:
        return 'Almost done! 📸 You can add a profile picture to personalize your account, or skip this step!';
      default:
        return "Welcome to Quest! Let's get you set up! 🚀";
    }
  };

  useEffect(() => {
    if (!username) {
      setUsernameError('^ Username cannot be empty');
    } else {
      setUsernameError('');
    }
  }, [username]);

  useEffect(() => {
    if (!collegeList.includes(college)) {
      setCollegeError('^ Please select a valid UNSW college');
    } else {
      setCollegeError('');
    }
  }, [college]);

  const validateStep = () => {
    return (step === 1 && !usernameError) || (step === 2 && !collegeError);
  };

  const handleNext = () => {
    setTriedToProgress(true);
    if (validateStep()) {
      setTriedToProgress(false);
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleCreateAccount = async () => {
    try {
      setIsLoading(true);
      const email = auth.currentUser?.email;
      const uid = auth.currentUser?.uid;
      if (!email || !uid) throw new Error('This user does not exist');

      const newUser: User = {
        id: uid,
        name: username,
        email: email,
        college: college,
        badges: [],
        points: 0,
        join_date: Timestamp.fromDate(new Date()),
        tasks: [],
        events: [],
      };

      await setDoc(doc(db, 'users', uid), newUser, { merge: true });

      router.replace('/(tabs)');
    } catch (error: any) {
      showError('Error creating account:' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/'); // or use `router.push('/login')` depending on your routing
    } catch (error: any) {
      showError('Logout failed: ' + error.message);
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1" behavior="padding">
      {/* Fix for web version */}
      <TouchableWithoutFeedback
        onPress={() => {
          if (Platform.OS !== 'web') Keyboard.dismiss();
        }}
      >
        <SafeAreaView className="flex-1 justify-center m-5">
          <SafeAreaView className="flex-1 justify-center m-5">
            <View className="absolute top-0 right-0">
              <TouchableOpacity onPress={handleLogout} className="px-3 py-2 bg-gray-200 rounded-md">
                <Text className="text-sm font-semibold text-black">Logout</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-4xl font-semibold mb-5">Welcome to Quest!</Text>
            <Text className="text-lg font-semibold mb-10">
              Let&apos;s finish making your account
            </Text>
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
                {triedToProgress && <Text className="text-red-500">{usernameError}</Text>}
              </>
            )}

            {step === 2 && (
              <>
                <Text className="text-base">Which college are you in?</Text>
                <Select selectedValue={college} onValueChange={setCollege}>
                  <SelectTrigger
                    className="bg-white p-3 rounded-lg my-2 border-none"
                    variant="outline"
                    size="md"
                  >
                    <SelectInput placeholder="Press to Select" />
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectContent>
                      {collegeList.map((collegeName, index) => (
                        <SelectItem key={index} label={collegeName} value={collegeName} />
                      ))}
                    </SelectContent>
                  </SelectPortal>
                </Select>
                {triedToProgress && <Text className="text-red-500">{collegeError}</Text>}
              </>
            )}

            {step === 3 && (
              <>
                <View className="items-center mb-3">
                  <QuestAvatar size={'2xl'} username={username} avatarUrl={avatarUrl} />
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
                  <TouchableOpacity onPress={handleNext} className="bg-black px-5 py-3 rounded-lg">
                    <Text className="text-white text-base">Next</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={handleCreateAccount}
                    disabled={isLoading}
                    className="bg-black px-5 py-3 rounded-lg"
                  >
                    <Text className="text-white text-base">
                      {isLoading ? 'Loading...' : 'Finish Account'}
                    </Text>
                  </TouchableOpacity>
                )}
              </HStack>
            </View>
          </SafeAreaView>

          {/* Clancy Mascot with Speech Bubble */}
          <View className="absolute bottom-8 right-6 flex-row items-end">
            {/* Speech Bubble */}
            <View className="mb-16 mr-3">
              <View className="bg-white rounded-2xl px-4 py-3 shadow-lg border border-gray-200 max-w-64">
                <Text className="text-sm font-medium text-gray-800 leading-5">
                  {getClancyMessage()}
                </Text>
                {/* Speech bubble tail pointing right */}
                <View className="absolute bottom-4 right-[-8px] w-0 h-0 border-l-8 border-t-8 border-b-8 border-l-white border-t-transparent border-b-transparent" />
                <View className="absolute bottom-4 right-[-9px] w-0 h-0 border-l-8 border-t-8 border-b-8 border-l-gray-200 border-t-transparent border-b-transparent" />
              </View>
            </View>

            {/* Clancy Image */}
            <View>
              <Image
                source={require('@/assets/images/clancy.png')}
                className="w-36 h-36"
                resizeMode="contain"
              />
            </View>
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default FinishAccountScreen;
