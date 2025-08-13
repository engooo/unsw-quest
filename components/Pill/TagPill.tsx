import { ALL_EVENT_TAG_CONFIG } from '@/config/eventTags';
import { ALL_TASK_TAG_CONFIG } from '@/config/taskTags';
import React from 'react';
import Pill from './Pill';

interface TagPillProps {
  label: string;
  size?: 'small' | 'medium' | 'large';
}

const TagPill: React.FC<TagPillProps> = ({ label, size = 'medium' }) => {
  return (
    <Pill
      label={label}
      type="tag"
      size={size}
      tagConfigs={[ALL_EVENT_TAG_CONFIG, ALL_TASK_TAG_CONFIG]}
    />
  );
};

export default TagPill;
