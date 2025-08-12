// Streak Reward Configuration
// Configurable points and badges for streak milestones

import { BadgeType } from './badges';

export interface StreakMilestone {
  streakCount: number;
  points: number;
  badge?: BadgeType;
  message?: string;
}

export const STREAK_BASE_POINTS = 50;

// Streak milestones with their rewards
export const STREAK_MILESTONES: StreakMilestone[] = [
  {
    streakCount: 5,
    points: STREAK_BASE_POINTS,
    badge: BadgeType.StreakStarter,
    message: "You've earned the Streak Starter badge!",
  },
];

/**
 * Get the milestone configuration for a specific streak count
 * @param streakCount - The current streak count
 * @returns The milestone configuration if it exists, null otherwise
 */
export const getMilestoneForStreak = (streakCount: number): StreakMilestone | null => {
  return STREAK_MILESTONES.find((milestone) => milestone.streakCount === streakCount) ?? null;
};

/**
 * Calculate points for a streak milestone
 * @param currentStreak - Current streak count
 * @param streakGoal - Streak goal that was reached
 * @returns The points to award
 */
export const calculateStreakPoints = (currentStreak: number, streakGoal: number): number => {
  const milestoneMultiplier = Math.floor(currentStreak / streakGoal);
  return STREAK_BASE_POINTS * milestoneMultiplier;
};
