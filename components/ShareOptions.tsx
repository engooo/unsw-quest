// Modal for managing sharing tasks
// User can search for users to share the task with.
// Users can remove members from the shared list.

import { Button, ButtonText } from '@/components/library/ui/button';
import { Heading } from '@/components/library/ui/heading';
import { CloseIcon, Icon } from '@/components/library/ui/icon';
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from '@/components/library/ui/modal';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import {
  addParticipantToSharedTask,
  getSharedTaskParticipants,
} from '@/services/sharedTaskService';
import { searchUsersByName } from '@/services/userService';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, TextInput } from 'react-native';
import ListMember, { ListMemberType } from './ListMember';

interface ShareOptionsModalProps {
  taskId: string;
  ownerId: string;
  isOpen: boolean;
  onClose: () => void;
}

const ShareOptionsModal: React.FC<ShareOptionsModalProps> = ({
  taskId,
  ownerId,
  isOpen,
  onClose,
}) => {
  const [initialMembers, setInitialMembers] = useState<string[]>([]);
  const [tempMembers, setTempMembers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      getSharedTaskParticipants(taskId).then((data) => {
        setInitialMembers(data);
        setTempMembers(data);
      });
    }
  }, [taskId, isOpen]);

  const handleRemove = useCallback((memberId: string) => {
    setTempMembers((prev) => prev.filter((id) => id !== memberId));
  }, []);

  const handleAddMember = useCallback(
    (memberId: string) => {
      if (!tempMembers.includes(memberId)) {
        setTempMembers((prev) => [...prev, memberId]);
      }
    },
    [tempMembers],
  );

  const handleSave = useCallback(async () => {
    setInitialMembers(tempMembers);
    await addParticipantToSharedTask(taskId, tempMembers);
    onClose();
  }, [tempMembers, taskId, onClose]);

  const handleCancel = useCallback(() => {
    setTempMembers(initialMembers);
    onClose();
  }, [initialMembers, onClose]);

  // Search for users by name using Firebase
  useEffect(() => {
    const performSearch = async () => {
      if (searchQuery.trim() === '') {
        setSearchResults([]);
        return;
      }

      try {
        const matchingUserIds = await searchUsersByName(searchQuery);
        // Filter out users that are already in tempMembers
        const filteredResults = matchingUserIds.filter((id) => !tempMembers.includes(id));
        setSearchResults(filteredResults);
      } catch (error) {
        console.error('Error searching users:', error);
        setSearchResults([]);
      }
    };

    // Debounce the search to avoid too many requests
    const timeoutId = setTimeout(performSearch, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, tempMembers]);

  const memberList = useMemo(() => {
    return tempMembers.map((memberId) => (
      <ListMember
        type={ownerId === memberId ? ListMemberType.NONE : ListMemberType.REMOVE}
        key={memberId}
        memberId={memberId}
        onRemove={() => handleRemove(memberId)}
      />
    ));
  }, [tempMembers, ownerId, handleRemove]);

  return (
    <Modal isOpen={isOpen} onClose={handleCancel} size="lg">
      <ModalBackdrop />
      <ModalContent className="h-[600px]">
        <ModalHeader className="flex-shrink-0">
          <Heading size="md">Sharing Options</Heading>
          <ModalCloseButton>
            <Icon as={CloseIcon} size="md" className="stroke-background-400" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody className="flex-1 flex flex-col">
          <Text size="sm" className="text-typography-500 mb-2 flex-shrink-0">
            Who do you want to share this task with?
          </Text>

          <TextInput
            placeholder="Search to add..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="bg-background-100 rounded p-2 mb-2 flex-shrink-0"
          />

          {searchResults.length > 0 && (
            <VStack className="mb-4 flex-shrink-0">
              <Text className="text-xs text-typography-400 mb-1">Suggestions:</Text>
              <VStack className="max-h-32 overflow-y-auto">
                {searchResults.map((id) => (
                  <Pressable key={id} onPress={() => handleAddMember(id)}>
                    <ListMember type={ListMemberType.ADD} memberId={id} onRemove={() => {}} />
                  </Pressable>
                ))}
              </VStack>
            </VStack>
          )}

          <Text className="text-xs text-typography-400 mb-1 flex-shrink-0">Selected Members:</Text>
          <VStack className="flex-1 overflow-y-auto">{memberList}</VStack>
        </ModalBody>

        <ModalFooter className="flex-shrink-0">
          <Button variant="outline" action="secondary" onPress={handleCancel}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button onPress={handleSave}>
            <ButtonText>Save</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default ShareOptionsModal;
