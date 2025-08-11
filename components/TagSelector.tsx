import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Icon } from '@/components/library/ui/icon';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { CheckIcon } from 'lucide-react-native';
import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';

interface TagConfig {
  color: string;
  backgroundColor: string;
}

interface TagSelectorProps<T extends string> {
  selectedTags: T[];
  onTagsChange: (tags: T[]) => void;
  availableTags: T[];
  tagConfig: Record<T, TagConfig>;
  label?: string;
  required?: boolean;
  maxHeight?: number;
  hasError?: boolean;
}

function TagSelector<T extends string>({
  selectedTags,
  onTagsChange,
  availableTags,
  tagConfig,
  label = 'Tags',
  required = false,
  maxHeight = 200,
  hasError = false,
}: TagSelectorProps<T>) {
  const toggleTag = (tag: T) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter((t) => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  return (
    <VStack className="gap-2">
      <Text className="text-sm font-medium text-gray-700">
        {label}
        {required && ' *'}
      </Text>
      <ScrollView
        className={`border border-gray-300 rounded-lg p-3 bg-white ${hasError ? 'border-red-500' : ''}`}
        style={{ maxHeight }}
        showsVerticalScrollIndicator={false}
      >
        <VStack className="gap-1">
          {availableTags.map((tag) => {
            const isSelected = selectedTags.includes(tag);
            const config = tagConfig[tag];

            return (
              <TouchableOpacity
                key={tag}
                onPress={() => toggleTag(tag)}
                className={`py-2 px-1 ${isSelected ? 'bg-gray-100 rounded-md' : ''}`}
              >
                <HStack className="items-center justify-between">
                  <HStack className="items-center gap-3 flex-1">
                    <Box
                      className="rounded-full px-3 py-1 border-2"
                      style={{
                        backgroundColor: isSelected ? config.color : config.backgroundColor,
                        borderColor: config.color,
                        borderWidth: isSelected ? 2 : 1,
                      }}
                    >
                      <Text
                        className="text-xs font-medium"
                        style={{ color: isSelected ? 'white' : config.color }}
                      >
                        {tag}
                      </Text>
                    </Box>
                  </HStack>

                  <Box
                    className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                      isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-300 bg-white'
                    }`}
                  >
                    {isSelected && <Icon as={CheckIcon} className="w-4 h-4 text-white" />}
                  </Box>
                </HStack>
              </TouchableOpacity>
            );
          })}
        </VStack>
      </ScrollView>
    </VStack>
  );
}

export default TagSelector;
