// Task Tags Configuration
// Tags specifically designed for tasks with their visual styling

import { GLOBAL_TAG_CONFIG, GlobalTagType } from './globalTags';

export enum TaskTagType {
  // Task-specific categories
  Study = 'Study',
  Assignment = 'Assignment',
  Project = 'Project',
  Research = 'Research',
  Reading = 'Reading',
  Homework = 'Homework',
  Exam = 'Exam',
  Lab = 'Lab',
  Tutorial = 'Tutorial',

  // Task priority/urgency
  Urgent = 'Urgent',
  Important = 'Important',
  LowPriority = 'Low Priority',

  // Task nature
  Review = 'Review',
  Practice = 'Practice',

  // College life
  Dorm = 'Dorm',
  Cleaning = 'Cleaning',
  Cooking = 'Cooking',

  // System-generated (not user-selectable)
  QuestChallenge = 'Quest Challenge',
}

// Combined tag type that includes both task-specific and global tags
export type AllTaskTagType = TaskTagType | GlobalTagType;

// Task tag color configuration (only for task-specific tags)
export const TASK_TAG_CONFIG: Record<TaskTagType, { color: string; backgroundColor: string }> = {
  // Task-specific categories
  [TaskTagType.Study]: { color: '#00B894', backgroundColor: '#00B89420' },
  [TaskTagType.Assignment]: { color: '#E17055', backgroundColor: '#E1705520' },
  [TaskTagType.Project]: { color: '#0984E3', backgroundColor: '#0984E320' },
  [TaskTagType.Research]: { color: '#6C5CE7', backgroundColor: '#6C5CE720' },
  [TaskTagType.Reading]: { color: '#A29BFE', backgroundColor: '#A29BFE20' },
  [TaskTagType.Homework]: { color: '#FDCB6E', backgroundColor: '#FDCB6E20' },
  [TaskTagType.Exam]: { color: '#E84393', backgroundColor: '#E8439320' },
  [TaskTagType.Lab]: { color: '#00CEC9', backgroundColor: '#00CEC920' },
  [TaskTagType.Tutorial]: { color: '#55A3FF', backgroundColor: '#55A3FF20' },

  // Task priority/urgency
  [TaskTagType.Urgent]: { color: '#E84393', backgroundColor: '#E8439320' },
  [TaskTagType.Important]: { color: '#FF7675', backgroundColor: '#FF767520' },
  [TaskTagType.LowPriority]: { color: '#B2BEC3', backgroundColor: '#B2BEC320' },

  // Task nature
  [TaskTagType.Review]: { color: '#FDCB6E', backgroundColor: '#FDCB6E20' },
  [TaskTagType.Practice]: { color: '#81ECEC', backgroundColor: '#81ECEC20' },

  // College life
  [TaskTagType.Dorm]: { color: '#FD79A8', backgroundColor: '#FD79A820' },
  [TaskTagType.Cleaning]: { color: '#74B9FF', backgroundColor: '#74B9FF20' },
  [TaskTagType.Cooking]: { color: '#00B894', backgroundColor: '#00B89420' },

  // System-generated (not user-selectable)
  [TaskTagType.QuestChallenge]: { color: '#9B59B6', backgroundColor: '#9B59B620' },
};

// Combined configuration that includes both task-specific and global tag configs
export const ALL_TASK_TAG_CONFIG: Record<
  AllTaskTagType,
  { color: string; backgroundColor: string }
> = {
  ...TASK_TAG_CONFIG,
  ...GLOBAL_TAG_CONFIG,
};

// Get all task tags (both task-specific and global)
export const getAllTaskTags = (): AllTaskTagType[] => {
  return [...Object.values(TaskTagType), ...Object.values(GlobalTagType)];
};

// Get selectable task tags (excluding system-generated ones like QuestChallenge)
export const getSelectableTaskTags = (): AllTaskTagType[] => {
  return getAllTaskTags().filter((tag) => tag !== TaskTagType.QuestChallenge);
};

// Get task-specific tags (excluding global ones)
export const getTaskSpecificTags = (): TaskTagType[] => {
  return Object.values(TaskTagType);
};

// Get global tags (for compatibility with shared tag functions)
export const getGlobalTags = (): GlobalTagType[] => {
  return Object.values(GlobalTagType);
};
