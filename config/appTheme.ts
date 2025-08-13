/**
 * Global App Theme Configuration
 *
 * Change the APP_THEME to instantly update the color scheme throughout your entire app!
 *
 * Available themes:
 * - 'sunrise': Warm yellow/orange tones (default)
 * - 'ocean': Cool blue tones
 */

import { Scheme } from '@/constants/Colors';

export const APP_THEME: Scheme = 'sunrise';

export const THEME_DESCRIPTIONS = {
  sunrise: 'Warm and energetic yellow/orange tones',
  ocean: 'Cool and calming blue tones',
} as const;

export default APP_THEME;
