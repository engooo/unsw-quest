import { Heading } from '@/components/library/ui/heading';
import { HStack } from '@/components/library/ui/hstack';
import { VStack } from '@/components/library/ui/vstack';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

interface PageLayoutProps {
  children: React.ReactNode;
  /** Optional title to display in the header */
  title?: string;
  /** Optional component to render on the right side of the header */
  headerLeft?: React.ReactNode;
  /** Optional component to render on the right side of the header */
  headerRight?: React.ReactNode;
  /** Whether to wrap content in a ScrollView (default: true) */
  showScrollView?: boolean;
  /** Custom className for the main content VStack */
  contentClassName?: string;
  /** Whether to show vertical scroll indicator in ScrollView (default: false) */
  showsVerticalScrollIndicator?: boolean;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  headerRight,
  headerLeft,
  showScrollView = true,
  contentClassName = 'flex-1 p-4',
  showsVerticalScrollIndicator = false,
}) => {
  const { gradientPalette, colors } = useThemeScheme();

  const content = (
    <VStack className={contentClassName}>
      {(headerLeft || title) && (
        <HStack className="items-center mb-4 space-x-2">
          {headerLeft && headerLeft}
          {title && <Heading className="ml-2">{title}</Heading>}
          {headerRight && <View className="ml-auto">{headerRight}</View>}
        </HStack>
      )}
      {children}
    </VStack>
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Base gradient */}
      <LinearGradient
        colors={gradientPalette as [string, string, ...string[]]}
        locations={[0, 0.45, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Subtle top glow */}
      <Svg style={styles.topGlow} viewBox="0 0 300 300">
        <Circle cx="150" cy="0" r="220" fill={colors.overlay} opacity={0.35} />
      </Svg>

      {/* Decorative bottom waves */}
      <Svg style={styles.wave} viewBox="0 0 375 160" preserveAspectRatio="none">
        <Path
          d="M0,120 C90,170 285,60 375,120 L375,160 L0,160 Z"
          fill={colors.overlay}
          opacity={0.18}
        />
        <Path
          d="M0,135 C120,175 255,85 375,130 L375,160 L0,160 Z"
          fill={colors.overlay}
          opacity={0.1}
        />
      </Svg>

      {/* Content */}
      <SafeAreaView style={{ flex: 1 }}>
        {showScrollView ? (
          <ScrollView
            showsVerticalScrollIndicator={showsVerticalScrollIndicator}
            contentContainerStyle={{ flexGrow: 1 }}
          >
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  topGlow: {
    position: 'absolute',
    top: -80,
    left: -60,
    width: 300,
    height: 300,
  },
  wave: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 160,
  },
});

export default PageLayout;
