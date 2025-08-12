import TagFilterModal from '@/components/Filter/TagFilter/TagFilterModal';
import { ALL_EVENT_TAG_CONFIG, AllEventTagType, getAllEventTags } from '@/config/eventTags';
import React from 'react';

interface EventTagFilterProps {
  selectedTags: AllEventTagType[];
  onTagsChange: (tags: AllEventTagType[]) => void;
  isOpen: boolean;
  onClose: () => void;
}

const EventTagFilter: React.FC<EventTagFilterProps> = ({
  selectedTags,
  onTagsChange,
  isOpen,
  onClose,
}) => {
  const availableTags = getAllEventTags();

  return (
    <TagFilterModal
      selectedTags={selectedTags}
      onTagsChange={onTagsChange}
      availableTags={availableTags}
      tagConfig={ALL_EVENT_TAG_CONFIG}
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Events by Tags"
    />
  );
};

export default EventTagFilter;
