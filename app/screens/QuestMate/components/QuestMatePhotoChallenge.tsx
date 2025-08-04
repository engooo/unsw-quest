import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Alert, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/button';
import * as ImagePicker from 'expo-image-picker';
import { hasPhotoTakenToday, uploadQuestmatePhoto, fetchPhotoTaken } from '@/services/questMateService';
import { getUserId } from '@/services/userService';
import * as Device from 'expo-device';

type QuestMatePhotoChallengeProps = {
  onPhotoSubmission: (uri: string) => void;
};

const QuestMatePhotoChallenge = ({ onPhotoSubmission }: QuestMatePhotoChallengeProps) => {
  const [photoTaken, setPhotoTaken] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const isRealDevice = Device.isDevice && Platform.OS !== 'web';

  useEffect(() => {
    const fetchData = async () => {
      const userId = await getUserId();
      if (!userId) {
        console.error('User ID not found');
        return;
      }

      // Check if the user has taken photo today
      try {
        const hasTakenPhoto = await hasPhotoTakenToday();
        if (hasTakenPhoto) {
          const photoUrl = await fetchPhotoTaken();
          setPhoto(photoUrl);
          setPhotoTaken(true);
        }
      } catch (error) {
        console.error('Error checking if answered today:', error);
      }
    };
    fetchData();
  }, []);

  const takePhoto = async () => {
    console.log('Taking photo...');
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission to access camera is required!');
      return;
    }

    let result;
    if (isRealDevice) {
      result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
    } else {
      result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
    }

    if (!result.canceled) {
      console.log('Photo taken:', result.assets[0].uri);
      setPhotoTaken(true);
      const photoUrl = await uploadQuestmatePhoto(result.assets[0].uri)
      console.log('Photo uploaded:', photoUrl);
      setPhoto(photoUrl);
      onPhotoSubmission(photoUrl);
    }
  };

  return (
    <>
      <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
        <View className="flex-row items-center gap-2 mb-4">
          <Ionicons name="camera-outline" size={24} color="white" />
          <Text className="text-white text-lg font-bold">Photo Challenge</Text>
        </View>
        {photoTaken ? (
          <View className="gap-4">
            <View className="bg-purple-500 rounded-2xl border-2 border-white/30 p-5 items-center">
              {photo ? (
                <Image
                  source={{ uri: photo }}
                  className="w-full aspect-[4/3] rounded-2xl mb-4"
                  resizeMode="cover"
                />
              ) : (
                <>
                  <Text className="text-white text-center text-lg font-semibold mb-4">Uploading photo...</Text>
                  <ActivityIndicator size="large" color="#ffffff" className="mb-4" />
                </>
              )}
            </View>
            <View className="bg-green-500/20 rounded-2xl p-4 border border-green-400/30">
              <Text className="text-white text-center text-lg font-semibold">
                Perfect partnership shot!
              </Text>
              <Text className="text-white text-center text-sm mt-1">
                🦁 Clancy approves of this teamwork!
              </Text>
            </View>
          </View>
        ) : (
          <View className="gap-4">
            <TouchableOpacity
              className="h-52 bg-white/10 rounded-2xl border-2 border-dashed border-white/40 items-center justify-center"
              onPress={takePhoto}
            >
              <Ionicons name="camera-outline" size={40} color="white" />
              <Text className="text-white mt-3">Take a photo together with</Text>
              <Text className="text-yellow-300 font-bold">Clancy the Lion!</Text>
            </TouchableOpacity>
            <Button
              onPress={takePhoto}
              className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg"
            >
              <Ionicons name="camera-outline" size={20} color="#9333EA" className="mr-3" />
              <Text className="text-purple-600 font-bold">Take Photo</Text>
            </Button>
          </View>
        )}
      </View>
    </>
  );
};

export default QuestMatePhotoChallenge;
