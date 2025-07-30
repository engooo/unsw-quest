import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { getCurrentUserStreakData } from "@/services/streakService";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState, useEffect } from "react";
import { Pressable } from "react-native";

interface StreakCardProps {
  onPress?: () => void;
  refreshTrigger?: number;
}

const StreakCard: React.FC<StreakCardProps> = ({ onPress, refreshTrigger }) => {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [streakGoal, setStreakGoal] = useState(5);

  const fetchStreakData = useCallback(() => {
    const loadData = async () => {
      try {
        const streakData = await getCurrentUserStreakData();
        
        setCurrentStreak(streakData.currentStreak);
        setStreakGoal(streakData.streakGoal);
      } catch (error) {
        console.error("Error fetching streak data:", error);
      }
    };
    
    loadData();
  }, []);

  useFocusEffect(fetchStreakData);

  useEffect(() => {
    if (refreshTrigger !== undefined) {
      fetchStreakData();
    }
  }, [refreshTrigger, fetchStreakData]);

  const progress = Math.min(currentStreak / streakGoal, 1);
  const progressWidth = progress * 100;
  const daysUntilGoal = Math.max(0, streakGoal - currentStreak);

  const getStreakIcon = () => {
    if (currentStreak >= streakGoal) return "flame";
    return "calendar";
  };

  const getStreakColor = () => {
    if (currentStreak >= streakGoal) return "#FF6B35";
    return "#4ECDC4";
  };

  return (
    <Pressable onPress={onPress}>
      <Box className="bg-white rounded-2xl p-4 shadow-sm">
        <VStack className="gap-3">
          <HStack className="justify-between items-center">
            <HStack className="items-center gap-2">
              <Box 
                className={`rounded-full p-2 ${
                  currentStreak >= streakGoal ? 'bg-orange-100' : 'bg-teal-100'
                }`}
              >
                <Ionicons 
                  name={getStreakIcon()} 
                  size={20} 
                  color={getStreakColor()} 
                />
              </Box>
              <VStack>
                <Text className="text-lg font-bold">
                  {currentStreak} Day{currentStreak !== 1 ? 's' : ''}
                </Text>
                <Text className="text-sm text-gray-500">Current Streak</Text>
              </VStack>
            </HStack>
          </HStack>

          <VStack className="gap-1">
            <HStack className="justify-between">
              <Text className="text-xs text-gray-500">
                Progress to {streakGoal} days
              </Text>
              <Text className="text-xs text-gray-500">
                {daysUntilGoal} day{daysUntilGoal !== 1 ? 's' : ''} to go
              </Text>
            </HStack>
            
            <Box className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <Box 
                className={`h-full rounded-full transition-all duration-300 ${
                  currentStreak >= streakGoal ? 'bg-orange-400' : 'bg-teal-400'
                }`}
                style={{ width: `${progressWidth}%` }}
              />
            </Box>
          </VStack>

          <Text className="text-xs text-center text-gray-600">
            {currentStreak >= streakGoal
              ? "Goal achieved! Keep going for bonus rewards!"
              : `Complete ${daysUntilGoal} more day${daysUntilGoal !== 1 ? 's' : ''} for your next reward!`
            }
          </Text>
        </VStack>
      </Box>
    </Pressable>
  );
};

export default StreakCard;
