import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import BadgePill from '@/components/Pill/BadgePill';
import { User } from '@/types/User';
import React from 'react';

interface UserBadgesSectionProps {
  user: User;
}

const UserBadgesSection: React.FC<UserBadgesSectionProps> = ({ user }) => {
  if (user.badges && user.badges.length > 0) {
    return (
      <VStack className="gap-3">
        <Text className="text-lg font-semibold text-gray-900">Badges ({user.badges.length})</Text>
        <HStack className="flex-wrap justify-center gap-x-3 gap-y-3">
          {user.badges.map((badge, index) => (
            <Box key={index} className="w-[45%]">
              <BadgePill badge={badge} size="medium" />
            </Box>
          ))}
        </HStack>
      </VStack>
    );
  }

  return (
    <VStack className="gap-3">
      <Text className="text-lg font-semibold text-gray-900">Badges</Text>
      <VStack className="bg-gray-50 rounded-xl p-4 items-center gap-2">
        <Text className="text-4xl">🎯</Text>
        <Text className="text-base text-gray-600 text-center">No badges earned yet!</Text>
      </VStack>
    </VStack>
  );
};

export default UserBadgesSection;
