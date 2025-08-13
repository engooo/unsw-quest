import { HStack } from '@/components/library/ui/hstack';
import { CalendarDaysIcon, Icon } from '@/components/library/ui/icon';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { Timestamp } from 'firebase/firestore';
import React from 'react';

interface TaskDueDateProps {
  dueDate: Timestamp;
}

const TaskDueDate: React.FC<TaskDueDateProps> = ({ dueDate }) => {
  const formatDueDate = (timestamp: Timestamp) => {
    const date = timestamp?.toDate() || new Date();
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <HStack className="items-center gap-3">
      <Icon as={CalendarDaysIcon} size="sm" className="text-gray-600" />
      <VStack className="flex-1">
        <Text className="text-sm font-medium text-gray-800">Due Date</Text>
        <Text className="text-sm text-gray-600">{formatDueDate(dueDate)}</Text>
      </VStack>
    </HStack>
  );
};

export default TaskDueDate;
