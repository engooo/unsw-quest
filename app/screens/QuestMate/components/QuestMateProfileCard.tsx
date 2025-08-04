import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { getQuestMate } from '@/services/questMateService';
import { getUserId } from '@/services/userService';
import { firestore } from '@/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import QuestAvatar from '@/app/components/QuestAvatar';

const QuestMateProfileCard = () => {
  const [mateData, setMateData] = useState<any>(null);

  useEffect(() => {
    const fetchMateData = async () => {
      const userId = await getUserId();
      const partnerId = await getQuestMate(userId);

      if (partnerId) {
        const partnerRef = doc(firestore, 'users', partnerId);
        const partnerSnap = await getDoc(partnerRef);
        if (partnerSnap.exists()) {
          setMateData(partnerSnap.data());
        }
      }
    };

    fetchMateData();
  }, []);

  return (
    <>
      <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
        {!mateData ? (
          <Text>Loading your QuestMate...</Text>
        ) : (
          <View className="flex-row items-center">
            <View className="relative">
              <QuestAvatar
                size="xl"
                username={mateData.name}
                avatarUrl={mateData.avatarUrl}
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
