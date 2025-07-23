import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { getCurrentUserCollege } from "@/services/userService";
import { CollegeLeaderboard } from "@/types/CollegeLeaderboard";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";

const CollegeLeaderboardRow: React.FC<{ college: CollegeLeaderboard, rank: number }> = ({ college, rank}) => {
  const [userCollege, setUserCollege] = useState<string>('');
    
  const refreshUserCollege = useCallback(async () => {
    try {
      setUserCollege(await getCurrentUserCollege());
    } catch (error) {
      console.error("Error fetching user's college:", error);
    }
  }, []);
  
  useFocusEffect(
    useCallback(() => {
      refreshUserCollege();
    }, [refreshUserCollege])
  );

  return (
    <HStack
      className={`bg-white rounded-2xl p-4 mb-4 shadow-sm items-center justify-between ${
        college.name === userCollege ? 'border-2 border-blue-500' : ''
      }`}
    >

      <HStack className="items-center">
        <Text className="text-lg font-semibold w-6 text-right mr-3">
          {rank}
        </Text>

        <VStack className="flex-shrink max-w-[220px]">
          <Text
            size="lg"
            className="font-extrabold"
            numberOfLines={2}
          >
            {college.name}
          </Text>
        </VStack>
      </HStack>
      
      <Text className="text-base font-semibold text-right ml-2">
        {college.points} pts
      </Text>

    </HStack>
  );
};

export default CollegeLeaderboardRow;
