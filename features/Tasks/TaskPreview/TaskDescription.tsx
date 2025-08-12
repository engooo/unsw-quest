import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import React from 'react';

interface TaskDescriptionProps {
  description: string;
}

const TaskDescription: React.FC<TaskDescriptionProps> = ({ description }) => {
  return (
    <Box>
      <Text className="text-gray-700 leading-6">{description}</Text>
    </Box>
  );
};

export default TaskDescription;
