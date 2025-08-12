// Badge template for UNSW Quest

import { BadgeType } from '@/config/badges';

// Badges are now controlled by the BadgeType enum with configurable icons
export type Badge = BadgeType;

export const exampleBadge: Badge = BadgeType.FirstSteps;
