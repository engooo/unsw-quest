import { HStack } from '@/components/library/ui/hstack';
import { Icon } from '@/components/library/ui/icon';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { Filter } from 'lucide-react-native';
import React from 'react';

interface FilterStatusBarProps {
  filterCount: number;
  onClearFilters: () => void;
}

const FilterStatusBar: React.FC<FilterStatusBarProps> = ({ filterCount, onClearFilters }) => {
  if (filterCount === 0) return null;

  return (
    <VStack className="mb-4">
      <HStack className="items-center justify-between px-4 py-2 bg-blue-50 rounded-lg border border-blue-200">
        <HStack className="items-center gap-2">
          <Icon as={Filter} size="sm" className="text-blue-600" />
          <Text className="text-sm text-blue-700">
            Filtered by {filterCount} tag{filterCount !== 1 ? 's' : ''}
          </Text>
        </HStack>
        <Pressable onPress={onClearFilters}>
          <Text className="text-sm text-blue-600 font-medium">Clear</Text>
        </Pressable>
      </HStack>
    </VStack>
  );
};

export default FilterStatusBar;
