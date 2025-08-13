import BadgePill from '@/components/Pill/BadgePill';
import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { Badge } from '@/types/Badge';
import React from 'react';

interface TaskRewardsProps {
  points?: number;
  badges?: Badge[];
}

const TaskRewards: React.FC<TaskRewardsProps> = ({ points, badges }) => {
  if (!points && (!badges || badges.length === 0)) {
    return null;
  }

  return (
    <Box>
      <Text className="text-sm font-medium text-gray-800 mb-2">Rewards</Text>
      <VStack space="sm">
        {points && (
          <HStack className="items-center gap-2">
            <Text className="text-sm text-gray-600">Points:</Text>
            <Text className="text-sm font-semibold text-green-600">{points}</Text>
          </HStack>
        )}
        {badges && badges.length > 0 && (
          <VStack space="xs">
            <Text className="text-sm text-gray-600">Badges:</Text>
            <HStack className="gap-1 flex-wrap">
              {badges.map((badge, index) => (
                <BadgePill key={index} badge={badge} size="small" />
              ))}
            </HStack>
          </VStack>
        )}
      </VStack>
    </Box>
  );
};

export default TaskRewards;
