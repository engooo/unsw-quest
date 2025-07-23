import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { auth } from "@/firebaseConfig";
import { User } from "@/types/User";
import React from "react";

const LeaderboardRow: React.FC<{ user: User, rank: number, showCollege: boolean }> = ({ user, rank, showCollege }) => {
  return (
    <HStack
      className={`bg-white rounded-2xl p-4 mb-4 shadow-sm items-center justify-between ${
        user.id === auth.currentUser?.uid ? 'border-2 border-blue-500' : ''
      }`}
    >
      <HStack className="items-center flex-1">
        <Text className="text-lg font-semibold w-6 text-right mr-3">
          {rank}
        </Text>
        <Avatar size="md" className="mr-3">
          <AvatarFallbackText>{user.name}</AvatarFallbackText>
          {user.avatarUrl && (
            <AvatarImage source={{ uri: user.avatarUrl }} alt={user.name} />
          )}
        </Avatar>
        <VStack>
          <Text className="text-base font-extrabold">
            {user.name}
          </Text>
          {showCollege && (
            <Text size="sm">
              {user.college}
            </Text>
          )}
        </VStack>
      </HStack>
      <Text className="text-base font-semibold">{user.points} pts</Text>
    </HStack>
  );
};

export default LeaderboardRow;