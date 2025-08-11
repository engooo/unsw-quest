import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QuestMateProfile } from '@/types/QuestMateProfile';

type QuestMateProfileCardProps = {
  mateData?: QuestMateProfile; 
};

const QuestMateProfileCard = ({mateData} : QuestMateProfileCardProps) => {
  return (
    <>
      <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
        {!mateData ? (
          <Text className="text-white text-xl font-bold">Loading your QuestMate...</Text>
        ) : (
          <View className="flex-row items-center">
            <View className="relative">
              <Image
                source={
                  mateData.avatarUrl
                    ? { uri: mateData.avatarUrl }
                    : require('@/assets/images/no_profile.png')
                }
                className="w-20 h-20 rounded-2xl"
              />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-white text-xl font-bold">{mateData.name}</Text>
              <View className="flex-row items-center gap-1">
                <Ionicons name="home" size={16} color="white" />
                <Text className="text-white">{mateData.college}</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <Text className="text-white text-sm">1st year • Commerce</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </>
  );
};

export default QuestMateProfileCard;
