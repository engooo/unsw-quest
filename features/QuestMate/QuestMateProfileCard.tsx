import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QuestMateProfile } from '@/types/QuestMateProfile';
import QuestAvatar from '@/components/QuestAvatar';

type QuestMateProfileCardProps = {
  mateData?: QuestMateProfile;
};

const QuestMateProfileCard = ({ mateData }: QuestMateProfileCardProps) => {
  return (
    <>
      <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
        {!mateData ? (
          <Text className="text-white text-xl font-bold">Loading your QuestMate...</Text>
        ) : (
          <View className="flex-row items-center">
            <View className="relative">
              <QuestAvatar
                size="xl"
                username={mateData.name ?? 'Loading name...'}
                avatarUrl={mateData.avatarUrl ?? 'Loading avatar...'}
              />
            </View>
            <View className="ml-4 flex-1 items-cen">
              <Text className="text-white text-xl font-semibold px-1">{mateData.name}</Text>
              <View className="mt-2 self-start flex-row items-center rounded-full bg-white/10 px-2.5 py-1.5">
                <Ionicons name="home" size={16} color="white" />
                <Text className="text-white ml-1.5" numberOfLines={1}>
                  {mateData.college}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </>
  );
};

export default QuestMateProfileCard;
