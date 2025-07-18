// import {
//   Avatar,
//   AvatarFallbackText,
//   AvatarImage,
// } from "@/components/ui/avatar";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { CollegeLeaderboard } from "@/types/CollegeLeaderboard";
import React from "react";

const CollegeLeaderboardRow: React.FC<{ college: CollegeLeaderboard, rank: number }> = ({ college, rank}) => {
  return (
    <HStack 
      className={`bg-white rounded-2xl p-4 mb-4 shadow-sm items-center justify-between`}
    //   className={`bg-white rounded-2xl p-4 mb-4 shadow-sm items-center justify-between ${
    //     college.name === currentCollege ? 'border-2 border-blue-500' : ''
    //   }`}
    >

      <HStack>
        <Text className="text-lg font-semibold w-6 text-right mr-3">
          {rank}
        </Text>

        {/* AVATAR AS COLLEGE BADGE? */}

        <VStack className="flex-shrink max-w-[220px]">
          <Text
            className="text-base font-extrabold"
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
