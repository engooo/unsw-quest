import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { User } from '@/types/User';
import React from 'react';

interface UserStatsSectionProps {
  user: User;
}

const UserStatsSection: React.FC<UserStatsSectionProps> = ({ user }) => {
  return (
    <VStack className="gap-4 bg-gray-50 rounded-2xl p-4">
      <Text className="text-lg font-semibold text-gray-900">Stats</Text>
      <HStack className="justify-between">
        <VStack className="items-center flex-1">
          <Text className="text-2xl font-bold text-blue-600">{user.points}</Text>
          <Text className="text-sm text-gray-600">Points</Text>
        </VStack>
        <VStack className="items-center flex-1">
          <Text className="text-2xl font-bold text-green-600">{user.currentStreak || 0}</Text>
          <Text className="text-sm text-gray-600">Streak</Text>
        </VStack>
        <VStack className="items-center flex-1">
          <Text className="text-2xl font-bold text-purple-600">{user.badges?.length || 0}</Text>
          <Text className="text-sm text-gray-600">Badges</Text>
        </VStack>
      </HStack>
    </VStack>
  );
};

export default UserStatsSection;
