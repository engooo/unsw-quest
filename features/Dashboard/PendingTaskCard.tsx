import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import React from 'react';

import { Pressable } from '@/components/library/ui/pressable';
import { formatRelativeDueDate } from '@/utils/dateUtils';
import { useRouter } from 'expo-router';
import { Timestamp } from 'firebase/firestore';

export interface PendingTasksProps {
  title: string;
  dueDate: Timestamp;
  points: number | undefined;
}

const PendingTaskCard: React.FC<PendingTasksProps> = ({ title, dueDate, points }) => {
  const router = useRouter();

  return (
    <Pressable className="w-full" onPress={() => router.push('/tasks')}>
      <Box className="w-full bg-gray-50 rounded-2xl px-3 py-1 pt-3 pb-3 justify-center shadow-sm">
        <VStack space="xs" className="flex-1 items-left">
          <HStack className="justify-between">
            <Text size="md" className="text-typography-900 font-bold">
              {title}
            </Text>
            {points !== null && points !== undefined && !isNaN(points) && <Text>+{points} QP</Text>}
          </HStack>

          <Text
            size="sm"
            className={`${dueDate.toDate().getTime() < Date.now() ? 'text-red-500' : ''}`}
          >
            {formatRelativeDueDate(dueDate.toDate())}
          </Text>
        </VStack>
      </Box>
    </Pressable>
  );
};

export default PendingTaskCard;
