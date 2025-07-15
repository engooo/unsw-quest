import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';

export interface Tab {
  title: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, defaultTab }) => {
  const [activeTab, setActiveTab] = useState(() => {
    if (defaultTab && tabs.some(tab => tab.title === defaultTab)) {
      return defaultTab;
    }
    return tabs.length > 0 ? tabs[0].title : '';
  });

  const activeContent = tabs.find(tab => tab.title === activeTab)?.content;

  return (
    <>
      <Box className="flex-row mb-4">
        {tabs.map(tab => (
          <Pressable
            key={tab.title}
            onPress={() => setActiveTab(tab.title)}
            className={`flex-1 p-2 items-center border-b-2 ${activeTab === tab.title ? 'border-blue-500' : 'border-transparent'}`}
          >
            <Text className={`${activeTab === tab.title ? 'text-blue-500' : 'text-gray-500'} font-semibold`}>
              {tab.title}
            </Text>
          </Pressable>
        ))}
      </Box>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Box className="flex-1">
          {activeContent}
        </Box>
      </ScrollView>
    </>
  );
};

export default Tabs;
