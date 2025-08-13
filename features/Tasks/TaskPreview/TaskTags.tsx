import TagPill from '@/components/Pill/TagPill';
import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { Tag } from '@/types/Tag';
import React from 'react';

interface TaskTagsProps {
  tags?: Tag[];
}

const TaskTags: React.FC<TaskTagsProps> = ({ tags }) => {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <Box>
      <Text className="text-sm font-medium text-gray-800 mb-2">Tags</Text>
      <HStack className="gap-2 flex-wrap">
        {tags.map((tag, index) => (
          <TagPill key={index} label={tag as string} />
        ))}
      </HStack>
    </Box>
  );
};

export default TaskTags;
