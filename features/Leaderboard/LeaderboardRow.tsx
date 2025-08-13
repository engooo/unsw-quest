import QuestAvatar from '@/components/QuestAvatar';
import { HStack } from '@/components/library/ui/hstack';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { auth } from '@/firebaseConfig';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import { User } from '@/types/User';
import React, { useState } from 'react';
import UserDetailsModal from './UserDetails/UserDetailsModal';

const LeaderboardRow: React.FC<{ user: User; rank: number; showCollege: boolean }> = ({
  user,
  rank,
  showCollege,
}) => {
  const [showUserModal, setShowUserModal] = useState(false);
  const { colors } = useThemeScheme();

  return (
    <>
      <Pressable onPress={() => setShowUserModal(true)}>
        <HStack
          className="bg-white rounded-2xl p-4 mb-4 shadow-sm items-center justify-between"
          style={
            user.id === auth.currentUser?.uid ? { borderWidth: 2, borderColor: colors.accent } : {}
          }
        >
          <HStack className="items-center flex-1">
            <Text className="text-lg font-semibold w-6 text-right mr-3">{rank}</Text>
            <QuestAvatar
              size="md"
              username={user.name}
              avatarUrl={user.avatarUrl}
              className="mr-3"
            />
            <VStack className="flex-shrink max-w-[60%]">
              <Text className="text-base font-extrabold">{user.name}</Text>
              {showCollege && (
                <Text size="sm" className="flex-wrap leading-tight">
                  {user.college}
                </Text>
              )}
            </VStack>
          </HStack>
          <Text className="text-base font-semibold">{user.points} pts</Text>
        </HStack>
      </Pressable>

      <UserDetailsModal
        isOpen={showUserModal}
        onClose={() => setShowUserModal(false)}
        user={user}
      />
    </>
  );
};

export default LeaderboardRow;
