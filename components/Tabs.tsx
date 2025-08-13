import { Box } from '@/components/library/ui/box';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import React, { useState } from 'react';

export interface Tab {
  title: string;
  content: React.ReactNode;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onTabChange?: (tabTitle: string) => void;
  showCounts?: boolean;
}

const Tabs: React.FC<TabsProps> = ({ tabs, defaultTab, onTabChange, showCounts = false }) => {
  const [activeTab, setActiveTab] = useState(() => {
    if (defaultTab && tabs.some((tab) => tab.title === defaultTab)) {
      return defaultTab;
    }
    return tabs.length > 0 ? tabs[0].title : '';
  });
  const { colors } = useThemeScheme();

  const handleTabChange = (tabTitle: string) => {
    setActiveTab(tabTitle);
    onTabChange?.(tabTitle);
  };

  const activeContent = tabs.find((tab) => tab.title === activeTab)?.content;

  return (
    <>
      <Box className="flex-row mb-4">
        {tabs.map((tab) => (
          <Pressable
            key={tab.title}
            onPress={() => handleTabChange(tab.title)}
            className="flex-1 p-2 items-center border-b-2"
            style={{
              borderBottomColor: activeTab === tab.title ? colors.accent : 'transparent',
            }}
          >
            <Text
              className="font-semibold text-sm text-center"
              style={{
                color: activeTab === tab.title ? colors.accent : '#6B7280', // text-gray-500 equivalent
              }}
              numberOfLines={1}
              adjustsFontSizeToFit={true}
            >
              {tab.title}
              {showCounts && tab.count !== undefined ? ` (${tab.count})` : ''}
            </Text>
          </Pressable>
        ))}
      </Box>
      {activeContent}
    </>
  );
};

export default Tabs;
