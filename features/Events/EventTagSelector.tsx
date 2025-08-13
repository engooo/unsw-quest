import { ALL_EVENT_TAG_CONFIG, AllEventTagType, getAllEventTags } from '@/config/eventTags';
import React from 'react';
import TagSelector from '@/components/TagSelector';

interface EventTagSelectorProps {
  selectedTags: AllEventTagType[];
  onTagsChange: (tags: AllEventTagType[]) => void;
  maxHeight?: number;
  hasError?: boolean;
}

const EventTagSelector: React.FC<EventTagSelectorProps> = ({
  selectedTags,
  onTagsChange,
  maxHeight = 200,
  hasError = false,
}) => {
  return (
    <TagSelector
      selectedTags={selectedTags}
      onTagsChange={onTagsChange}
      availableTags={getAllEventTags()}
      tagConfig={ALL_EVENT_TAG_CONFIG}
      label="Tags"
      required={true}
      maxHeight={maxHeight}
      hasError={hasError}
    />
  );
};

export default EventTagSelector;
