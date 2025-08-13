import { HStack } from '@/components/library/ui/hstack';
import { Icon } from '@/components/library/ui/icon';
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
} from '@/components/library/ui/modal';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import TagSelector from '@/components/TagSelector';
import { X } from 'lucide-react-native';
import React from 'react';

interface TagConfig {
  color: string;
  backgroundColor: string;
}

interface TagFilterModalProps<T extends string> {
  selectedTags: T[];
  onTagsChange: (tags: T[]) => void;
  availableTags: T[];
  tagConfig: Record<T, TagConfig>;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

const TagFilterModal = <T extends string>({
  selectedTags,
  onTagsChange,
  availableTags,
  tagConfig,
  isOpen,
  onClose,
  title = 'Filter by Tags',
}: TagFilterModalProps<T>) => {
  const clearAllTags = () => {
    onTagsChange([]);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent>
        <ModalHeader>
          <HStack className="items-center justify-between flex-1">
            <Text className="text-lg font-semibold">{title}</Text>
            <ModalCloseButton>
              <Icon as={X} size="lg" />
            </ModalCloseButton>
          </HStack>
        </ModalHeader>
        <ModalBody>
          <VStack className="gap-4">
            {selectedTags.length > 0 && (
              <HStack className="justify-between items-center">
                <Text className="text-sm text-gray-600">
                  {selectedTags.length} tag{selectedTags.length !== 1 ? 's' : ''} selected
                </Text>
                <Pressable onPress={clearAllTags}>
                  <Text className="text-sm text-blue-600 font-medium">Clear All</Text>
                </Pressable>
              </HStack>
            )}

            <TagSelector
              selectedTags={selectedTags}
              onTagsChange={onTagsChange}
              availableTags={availableTags}
              tagConfig={tagConfig}
              label=""
              maxHeight={300}
              hasError={false}
            />
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default TagFilterModal;
