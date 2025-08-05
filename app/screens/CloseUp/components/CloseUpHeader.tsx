import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const CloseUpHeader = () => {
  const handleClose = () => {
    router.back();
  };

  return (
    <View 
      className="absolute top-0 left-0 right-0 z-50 bg-green-800/90"
      style={{ 
        paddingTop: 60, // Space for notch/dynamic island
        paddingBottom: 16,
        paddingHorizontal: 20,
      }}
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center gap-4">
          <TouchableOpacity onPress={handleClose}>
            <View className="bg-white/20 rounded-full p-2">
              <Ionicons name="chevron-back-outline" size={24} color="white" />
            </View>
          </TouchableOpacity>
          <Image
            source={require('@/assets/images/questmate-logo.png')}
            className="w-16 h-16"
            resizeMode="contain"
          />
          <View>
            <Text className="text-white text-2xl font-bold">Campus Close-Up</Text>
            <Text className="text-white opacity-80">How well do you know UNSW?:</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CloseUpHeader;
