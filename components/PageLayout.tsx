import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface PageLayoutProps {
  /** The main content to render inside the page layout */
  children: React.ReactNode;
  /** Optional title to display in the header */
  title?: string;
  /** Optional component to render on the right side of the header */
  headerRight?: React.ReactNode;
  /** Whether to wrap content in a ScrollView (default: true) */
  showScrollView?: boolean;
  /** Custom className for the main content VStack */
  contentClassName?: string;
  /** Whether to show vertical scroll indicator in ScrollView (default: false) */
  showsVerticalScrollIndicator?: boolean;
}

/**
 * A reusable page layout component that provides consistent styling across the app.
 * Includes LinearGradient background, SafeAreaView, optional ScrollView, and header.
 */
export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  headerRight,
  showScrollView = true,
  contentClassName = 'flex-1 p-4',
  showsVerticalScrollIndicator = false,
}) => {
  const content = (
    <VStack className={contentClassName}>
      {title && (
        <HStack className="justify-between items-center mb-4">
          <Heading>{title}</Heading>
          {headerRight && headerRight}
        </HStack>
      )}
      {children}
    </VStack>
  );

  return (
    <LinearGradient colors={['#FFFFFF', '#FEF9C3']} style={{ flex: 1 }}>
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
    </LinearGradient>
  );
};

export default PageLayout;
