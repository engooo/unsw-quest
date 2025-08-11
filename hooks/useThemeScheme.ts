/**
 * Hook for managing color schemes that integrates with the existing theme system
 */

import { APP_THEME } from '@/constants/AppTheme';
import { Colors, SCHEME_COLORS, SCHEME_PALETTES } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export function useThemeScheme() {
  // Always use the global app theme - no overrides allowed
  const scheme = APP_THEME;
  const colorScheme = useColorScheme() ?? 'light';

  // Get the base theme colors (light/dark)
  const baseColors = Colors[colorScheme];

  // Get scheme-specific colors
  const schemeColors = SCHEME_COLORS[scheme];

  // Get gradient palette for the scheme
  const gradientPalette = SCHEME_PALETTES[scheme];

  // Adapt scheme colors based on light/dark mode
  const adaptedColors = {
    ...schemeColors,
    // Override text colors to respect system theme
    text: colorScheme === 'dark' ? schemeColors.text : baseColors.text,
    background: colorScheme === 'dark' ? schemeColors.primary : gradientPalette[0],
  };

  return {
    scheme,
    colorScheme,
    colors: adaptedColors,
    baseColors,
    gradientPalette,
    // Helper functions
    getSchemeColor: (colorKey: keyof typeof schemeColors) => adaptedColors[colorKey],
    getBaseColor: (colorKey: keyof typeof baseColors) => baseColors[colorKey],
  };
}

// Hook for getting scheme-aware colors similar to useThemeColor
export function useSchemeColor(
  props: { light?: string; dark?: string; scheme?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark,
) {
  const { colorScheme, baseColors, colors } = useThemeScheme(); // Always use global theme

  // Priority: props override > scheme colors > base colors
  const colorFromProps = props[colorScheme] || props.scheme;

  if (colorFromProps) {
    return colorFromProps;
  } else {
    // Try to get from scheme colors first, fallback to base colors
    return colors[colorName as keyof typeof colors] || baseColors[colorName];
  }
}
