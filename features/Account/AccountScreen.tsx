import LogoutButton from '@/components/LogoutButton';
import QuestAvatar from '@/components/QuestAvatar';
import RewardCard from '@/components/RewardCard';
import { PageLayout } from '@/components/PageLayout';
import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Icon } from '@/components/library/ui/icon';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import {
  getCurrentUserAvatarUrl,
  getCurrentUserBadges,
  getCurrentUserCollege,
  getCurrentUserEmail,
  getCurrentUserJoinDate,
  getCurrentUserName,
  getCurrentUserQuestPoints,
} from '@/services/userService';
import { Badge } from '@/types/Badge';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { UserIcon } from 'lucide-react-native';
import React, { useCallback, useState } from 'react';
import EditProfileButton from './EditProfileButton';
import PersonalInformationDetail from './PeronalInformationDetail';

export const AccountScreen: React.FC = () => {
  const [avatarUrl, setAvatarUrl] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [points, setPoints] = useState<number>(0);
  const [badges, setBadges] = useState<Badge[]>([]);

  const refreshUserData = useCallback(async () => {
    try {
      const currentAvatarUrl = (await getCurrentUserAvatarUrl()) ?? '';
      const clearCacheUrl = currentAvatarUrl
        ? currentAvatarUrl +
          (currentAvatarUrl.includes('?') ? `&t=${Date.now()}` : `?t=${Date.now()}`)
        : '';

      setAvatarUrl(clearCacheUrl);
      setName(await getCurrentUserName());
      setEmail(await getCurrentUserEmail());
      setCollege(await getCurrentUserCollege());
      setJoinDate(await getCurrentUserJoinDate());
      setPoints(await getCurrentUserQuestPoints());
      setBadges(await getCurrentUserBadges());
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshUserData();
    }, [refreshUserData]),
  );

  return (
    <PageLayout
      title="Account"
      showScrollView={true}
      showsVerticalScrollIndicator={false}
      contentClassName="px-4 pt-4 pb-20 gap-6 items-center"
    >
      {/* Avatar */}
      <QuestAvatar size={'2xl'} username={name} avatarUrl={avatarUrl} />

      {/* Name */}
      <Text className="text-3xl text-typography-900 font-bold">{name}</Text>

      {/* Personal Information */}
      <Box className="w-full bg-white rounded-lg p-4 shadow-sm gap-4">
        <HStack space="sm" className="justify-between">
          <HStack space="sm" className="items-center">
            <Icon as={UserIcon} size="lg" className="black" />
            <Text className="text-xl text-typography-900 font-extrabold dark:text-gray-100">
              Personal Information
            </Text>
          </HStack>
          <EditProfileButton onSave={refreshUserData} />
        </HStack>

        <VStack space="sm">
          <PersonalInformationDetail icon="UserIcon" text={name} detail="Name" />
          <PersonalInformationDetail icon="MailIcon" text={email} detail="Email" />
          <PersonalInformationDetail icon="MapPin" text={college} detail="College" />
          <PersonalInformationDetail icon="Calendar" text={joinDate} detail="Member Since" />
        </VStack>
      </Box>

      {/* Quest Card */}
      <VStack className="w-full bg-white rounded-lg p-4 shadow-sm gap-4">
        {/* Quest Points */}
        <Text className="text-lg font-semibold dark:text-gray-100">Quest Points</Text>
        <HStack space="md" className="items-center">
          <Text size="6xl" className="">
            {points}
          </Text>
        </HStack>

        {/* Quest Rewards */}
        <Text className="text-lg font-semibold dark:text-gray-100">Quest Badges</Text>
        <HStack className="flex-wrap justify-center" style={{ rowGap: 16, columnGap: 16 }}>
          {badges.map((badge: Badge, index: number) => (
            <Box key={index} style={{ width: '45%' }}>
              <RewardCard
                key={index}
                icon={<Ionicons name={'shield'} size={24} color={'gold'} />}
                name={badge}
              />
            </Box>
          ))}
        </HStack>
      </VStack>

      <LogoutButton />
    </PageLayout>
  );
};

export default AccountScreen;
