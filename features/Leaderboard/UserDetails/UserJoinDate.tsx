import { HStack } from '@/components/library/ui/hstack';
import { CalendarDaysIcon, Icon } from '@/components/library/ui/icon';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { User } from '@/types/User';
import React from 'react';

interface UserJoinDateProps {
  user: User;
}

const UserJoinDate: React.FC<UserJoinDateProps> = ({ user }) => {
  const formatJoinDate = (timestamp: any) => {
    try {
      // Handle Firestore Timestamp
      const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);
      return date.toLocaleDateString('en-AU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return 'Unknown';
    }
  };

  return (
    <VStack className="gap-3">
      <Text className="text-lg font-semibold text-gray-900">Member Since</Text>
      <HStack className="items-center gap-3">
        <Icon as={CalendarDaysIcon} size="md" className="text-gray-500" />
        <Text className="text-base text-gray-700">{formatJoinDate(user.join_date)}</Text>
      </HStack>
    </VStack>
  );
};

export default UserJoinDate;
