import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import QuestAvatar from '@/components/QuestAvatar';
import { User } from '@/types/User';
import React from 'react';

interface UserProfileHeaderProps {
  user: User;
}

const UserProfileHeader: React.FC<UserProfileHeaderProps> = ({ user }) => {
  return (
    <VStack className="items-center gap-4">
      <QuestAvatar
        size="xl"
        username={user.name}
        avatarUrl={user.avatarUrl}
        className="shadow-lg"
      />
      <VStack className="items-center gap-1">
        <Text className="text-2xl font-bold text-gray-900">{user.name}</Text>
        <Text className="text-base text-gray-600">{user.college}</Text>
      </VStack>
    </VStack>
  );
};

export default UserProfileHeader;
