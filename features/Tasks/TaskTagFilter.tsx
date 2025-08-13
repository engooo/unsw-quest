import TagFilterModal from '@/components/Filter/TagFilter/TagFilterModal';
import { ALL_TASK_TAG_CONFIG, AllTaskTagType, getSelectableTaskTags } from '@/config/taskTags';
import React from 'react';

interface TaskTagFilterProps {
  selectedTags: AllTaskTagType[];
  onTagsChange: (tags: AllTaskTagType[]) => void;
  isOpen: boolean;
  onClose: () => void;
}

const TaskTagFilter: React.FC<TaskTagFilterProps> = ({
  selectedTags,
  onTagsChange,
  isOpen,
  onClose,
}) => {
  const availableTags = getSelectableTaskTags();

  return (
    <TagFilterModal
      selectedTags={selectedTags}
      onTagsChange={onTagsChange}
      availableTags={availableTags}
      tagConfig={ALL_TASK_TAG_CONFIG}
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Tasks by Tags"
    />
  );
};

export default TaskTagFilter;
