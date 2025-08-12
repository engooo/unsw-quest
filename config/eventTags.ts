// Event Tags Configuration
// Tags specifically designed for events with their visual styling

import { GLOBAL_TAG_CONFIG, GlobalTagType } from './globalTags';

export enum EventTagType {
  // Core event categories
  Social = 'Social',
  Sport = 'Sport',
  Cultural = 'Cultural',
  Entertainment = 'Entertainment',

  // Event-specific tags
  Workshop = 'Workshop',
  Competition = 'Competition',
  Networking = 'Networking',
}

// Combined tag type that includes both event-specific and global tags
export type AllEventTagType = EventTagType | GlobalTagType;

// Event tag color configuration (only for event-specific tags)
export const EVENT_TAG_CONFIG: Record<EventTagType, { color: string; backgroundColor: string }> = {
  // Core event categories
  [EventTagType.Social]: { color: '#FF6B6B', backgroundColor: '#FF6B6B20' },
  [EventTagType.Sport]: { color: '#45B7D1', backgroundColor: '#45B7D120' },
  [EventTagType.Cultural]: { color: '#FFEAA7', backgroundColor: '#FFEAA720' },
  [EventTagType.Entertainment]: { color: '#FD79A8', backgroundColor: '#FD79A820' },

  // Event-specific tags
  [EventTagType.Workshop]: { color: '#96CEB4', backgroundColor: '#96CEB420' },
  [EventTagType.Competition]: { color: '#FF7675', backgroundColor: '#FF767520' },
  [EventTagType.Networking]: { color: '#74B9FF', backgroundColor: '#74B9FF20' },
};

// Combined configuration that includes both event-specific and global tag configs
export const ALL_EVENT_TAG_CONFIG: Record<
  AllEventTagType,
  { color: string; backgroundColor: string }
> = {
  ...EVENT_TAG_CONFIG,
  ...GLOBAL_TAG_CONFIG,
};

// Get all event tags (both event-specific and global)
export const getAllEventTags = (): AllEventTagType[] => {
  return [...Object.values(EventTagType), ...Object.values(GlobalTagType)];
};

// Get only event-specific tags
export const getEventSpecificTags = (): EventTagType[] => {
  return Object.values(EventTagType);
};

// Get global tags (for compatibility with shared tag functions)
export const getGlobalTags = (): GlobalTagType[] => {
  return Object.values(GlobalTagType);
};
