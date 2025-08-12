import { Box } from '@/components/library/ui/box';
import { Icon } from '@/components/library/ui/icon';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { Filter } from 'lucide-react-native';
import React from 'react';

interface FilterButtonProps {
  onPress: () => void;
  filterCount: number;
}

const FilterButton: React.FC<FilterButtonProps> = ({ onPress, filterCount }) => {
  return (
    <Pressable onPress={onPress} className="relative">
      <Icon as={Filter} size="xl" />
      {filterCount > 0 && (
        <Box className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full items-center justify-center">
          <Text className="text-xs text-white font-bold">{filterCount}</Text>
        </Box>
      )}
    </Pressable>
  );
};

export default FilterButton;
