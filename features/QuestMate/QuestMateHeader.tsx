import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const QuestMateHeader = () => {
  const handleClose = () => {
    router.back();
  };

  return (
    <>
      <View className="flex-row justify-between items-center mb-6">
        <View className="flex-row items-center gap-4">
          <TouchableOpacity
            onPress={handleClose}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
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
            <Text className="text-white text-2xl font-bold">QuestMate</Text>
            <Text className="text-white opacity-80">Meet today’s QuestMate:</Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default QuestMateHeader;
