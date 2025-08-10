// Button for managing sharing tasks
// Open up a modal with sharing interface.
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

const ShareTaskButton: React.FC<{ taskId: string; ownerId: string }> = ({ taskId, ownerId }) => {
  const [showModal, setShowModal] = useState(false);
  const [initialMembers, setInitialMembers] = useState<string[]>([]);
  const [tempMembers, setTempMembers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);

  useEffect(() => {
    getSharedTaskParticipants(taskId).then((data) => {
      setInitialMembers(data);
      setTempMembers(data);
    });
  }, [taskId]);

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
    setShowModal(false);
  }, [tempMembers, taskId]);

  const handleCancel = useCallback(() => {
    setTempMembers(initialMembers);
    setShowModal(false);
  }, [initialMembers]);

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
    <>
      <Button
        onPress={() => setShowModal(true)}
        className="bg-black rounded-full text-white font-semibold py-2 px-5"
      >
        <ButtonText>Sharing</ButtonText>
      </Button>

      <Modal isOpen={showModal} onClose={handleCancel} size="lg">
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

            <Text className="text-xs text-typography-400 mb-1 flex-shrink-0">
              Selected Members:
            </Text>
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
    </>
  );
};

export default ShareTaskButton;
