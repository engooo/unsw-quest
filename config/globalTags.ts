// Global Tags Configuration
// Tags that can be shared across different contexts (events, tasks, etc.)

export enum GlobalTagType {
  // Academic/Educational
  Academic = 'Academic',

  Society = 'Society',
  OWeek = 'O-Week',
  Career = 'Career',
}

// Global tag color configuration
export const GLOBAL_TAG_CONFIG: Record<GlobalTagType, { color: string; backgroundColor: string }> =
  {
    [GlobalTagType.Academic]: { color: '#4ECDC4', backgroundColor: '#4ECDC420' },
    [GlobalTagType.Society]: { color: '#81ECEC', backgroundColor: '#81ECEC20' },
    [GlobalTagType.OWeek]: { color: '#DDA0DD', backgroundColor: '#DDA0DD20' },
    [GlobalTagType.Career]: { color: '#6C5CE7', backgroundColor: '#6C5CE720' },
  };

// Get all global tags
export const getAllGlobalTags = (): GlobalTagType[] => {
  return Object.values(GlobalTagType);
};
