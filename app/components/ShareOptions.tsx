// Button for managing sharing tasks
// Open up a modal with sharing interface.
// User can search for users to share the task with.
// Users can remove members from the shared list.

import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { CloseIcon, Icon } from '@/components/ui/icon';
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader
} from '@/components/ui/modal';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { searchUsersByName } from '@/services/userService';
import React, { useEffect, useState } from 'react';
import { Pressable, TextInput } from 'react-native';
import ListMember, { ListMemberType } from './ListMember';
import { auth } from '@/firebaseConfig';

const fetchInitialSharedUsers = async (): Promise<string[]> => {
  // For now, return a static list of user IDs
  return [
    '7DdHlgjIx7WMZ2sAfWVWpskPIUB3',
    'ERQ4VOvTqrYF0rUE8RinOosKAs93',
    'FNQej81nbaSH75UCzOFLMlzHVbO2',
  ]
};

const saveSharedUsers = async (userIds: string[]) => {
  // Stub for saving to datastore
  console.log('Saving shared users:', userIds);
};

const ShareTaskButton: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [initialMembers, setInitialMembers] = useState<string[]>([]);
  const [tempMembers, setTempMembers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);

  useEffect(() => {
    fetchInitialSharedUsers().then(data => {
      setInitialMembers(data);
      setTempMembers(data);
    });
  }, []);

  const handleRemove = (memberId: string) => {
    setTempMembers(prev => prev.filter(id => id !== memberId));
  };

  const handleAddMember = (memberId: string) => {
    if (!tempMembers.includes(memberId)) {
      setTempMembers(prev => [...prev, memberId]);
    }
  };

  const handleSave = async () => {
    setInitialMembers(tempMembers);
    await saveSharedUsers(tempMembers);
    setShowModal(false);
  };

  const handleCancel = () => {
    setTempMembers(initialMembers);
    setShowModal(false);
  };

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
        const filteredResults = matchingUserIds.filter(id => !tempMembers.includes(id));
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

  const isCurrentUser = (userId: string) => {
    console.log(userId, auth.currentUser?.uid);
    return auth.currentUser?.uid === userId;
  }


  return (
    <>
      <Button onPress={() => setShowModal(true)}>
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
                  {searchResults.map(id => (
                    <Pressable key={id} onPress={() => handleAddMember(id)}>
                      <ListMember type={ListMemberType.ADD} memberId={id} onRemove={() => { }} />
                    </Pressable>
                  ))}
                </VStack>
              </VStack>
            )}

            <Text className="text-xs text-typography-400 mb-1 flex-shrink-0">Selected Members:</Text>
            <VStack className="flex-1 overflow-y-auto">
              {tempMembers.map(memberId => (
                <ListMember
                  type={isCurrentUser(memberId) ? ListMemberType.NONE : ListMemberType.REMOVE}
                  key={memberId}
                  memberId={memberId}
                  onRemove={() => handleRemove(memberId)}
                />
              ))}
            </VStack>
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
