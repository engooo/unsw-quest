import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { Task } from '@/types/Task';
import { formatDateTime } from '@/utils/dateUtils';
import React from 'react';

interface TaskStatusProps {
  task: Task;
  isQuestChallenge?: boolean;
  isSubscribed?: boolean;
}

const TaskStatus: React.FC<TaskStatusProps> = ({
  task,
  isQuestChallenge = false,
  isSubscribed = false,
}) => {
  // Determine status based on task type
  const getTaskStatus = () => {
    if (isQuestChallenge) {
      return isSubscribed ? 'Accepted' : 'Available';
    }
    return task.complete ? 'Completed' : 'In Progress';
  };

  const getStatusColor = () => {
    if (isQuestChallenge) {
      return isSubscribed ? 'text-green-600' : 'text-blue-600';
    }
    return task.complete ? 'text-green-600' : 'text-orange-600';
  };

  return (
    <Box>
      <HStack className="items-center gap-2">
        <Text className="text-sm font-medium text-gray-800">Status:</Text>
        <Text className={`text-sm font-semibold ${getStatusColor()}`}>{getTaskStatus()}</Text>
      </HStack>
      {task.complete && task.completedDate && (
        <Text className="text-xs text-gray-500 mt-1">
          Completed on {formatDateTime(task.completedDate.toDate())}
        </Text>
      )}
      {isQuestChallenge && isSubscribed && (
        <Text className="text-xs text-gray-500 mt-1">Quest challenge accepted</Text>
      )}
    </Box>
  );
};

export default TaskStatus;
