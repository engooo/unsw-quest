/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Tag } from '@/types/Tag';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export type Scheme = 'sunrise' | 'ocean';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

// Color scheme palettes for backgrounds and gradients
export const SCHEME_PALETTES: Record<Scheme, string[]> = {
  sunrise: ['#FFFAF1', '#FFF1C9', '#FFE299'], // warm
  ocean: ['#F5FAFF', '#E7F2FF', '#D6ECFF'], // cool (default)
};

// Scheme-specific colors that adapt to the chosen palette
export const SCHEME_COLORS: Record<
  Scheme,
  {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textSecondary: string;
    overlay: string;
    error: string;
    errorBackground: string;
    success: string;
    successBackground: string;
  }
> = {
  sunrise: {
    primary: '#FFE299',
    secondary: '#FFF1C9',
    accent: '#FF8C42',
    text: '#5D4E37',
    textSecondary: '#8B7355',
    overlay: 'rgba(255, 249, 241, 0.9)',
    error: '#DC2626',
    errorBackground: '#FEE2E2',
    success: '#059669',
    successBackground: '#D1FAE5',
  },
  ocean: {
    primary: '#D6ECFF',
    secondary: '#E7F2FF',
    accent: '#4A90E2',
    text: '#1F2937',
    textSecondary: '#6B7280',
    overlay: 'rgba(245, 250, 255, 0.9)',
    error: '#DC2626',
    errorBackground: '#FEE2E2',
    success: '#059669',
    successBackground: '#D1FAE5',
  },
};

// Tag colors that adapt to the current scheme
// These will be replaced by scheme-aware colors in components
export const TagColors: Record<Tag, string> = {
  'Quest Challenge': 'scheme-secondary', // Will use scheme.secondary
  'O-Week': 'scheme-primary', // Will use scheme.primary
};
