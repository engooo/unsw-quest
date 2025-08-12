import { Button, ButtonText } from '@/components/library/ui/button';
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
import { User } from '@/types/User';
import React from 'react';
import { ScrollView } from 'react-native';
import UserBadgesSection from './UserBadgesSection';
import UserJoinDate from './UserJoinDate';
import UserProfileHeader from './UserProfileHeader';
import UserStatsSection from './UserStatsSection';

interface UserDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ isOpen, onClose, user }) => {
  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="max-h-[85%]">
        <ModalHeader className="pb-4 border-b border-gray-200">
          <VStack className="flex-1">
            <Text className="text-xl font-bold text-gray-900">User Profile</Text>
          </VStack>
          <ModalCloseButton onPress={onClose}>
            <Icon as={CloseIcon} size="md" className="text-gray-500" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody className="py-0">
          <ScrollView showsVerticalScrollIndicator={false}>
            <VStack className="gap-6 py-4">
              <UserProfileHeader user={user} />
              <UserStatsSection user={user} />
              <UserJoinDate user={user} />
              <UserBadgesSection user={user} />
            </VStack>
          </ScrollView>
        </ModalBody>

        <ModalFooter className="pt-4 border-t border-gray-200">
          <Button variant="outline" onPress={onClose} className="flex-1">
            <ButtonText>Close</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default UserDetailsModal;
