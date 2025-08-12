// Tag type for UNSW Quest

import { AllEventTagType } from '@/config/eventTags';
import { GlobalTagType } from '@/config/globalTags';
import { AllTaskTagType } from '@/config/taskTags';

// Union type for all possible tags
export type Tag = AllEventTagType | AllTaskTagType | GlobalTagType;
