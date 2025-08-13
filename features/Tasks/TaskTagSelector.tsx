import TagSelector from '@/components/TagSelector';
import { ALL_TASK_TAG_CONFIG, AllTaskTagType, getSelectableTaskTags } from '@/config/taskTags';
import React from 'react';

interface TaskTagSelectorProps {
  selectedTags: AllTaskTagType[];
  onTagsChange: (tags: AllTaskTagType[]) => void;
  maxHeight?: number;
  hasError?: boolean;
}

const TaskTagSelector: React.FC<TaskTagSelectorProps> = ({
  selectedTags,
  onTagsChange,
  maxHeight = 200,
  hasError = false,
}) => {
  return (
    <TagSelector
      selectedTags={selectedTags}
      onTagsChange={onTagsChange}
      availableTags={getSelectableTaskTags()}
      tagConfig={ALL_TASK_TAG_CONFIG}
      label="Tags"
      required={false}
      maxHeight={maxHeight}
      hasError={hasError}
    />
  );
};

export default TaskTagSelector;
